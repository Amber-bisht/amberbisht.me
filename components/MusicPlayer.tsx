import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play, Pause, SkipForward, SkipBack, Loader2 } from 'lucide-react';

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

export interface Track {
    videoId: string;
    title: string;
    artist: string;
    startTime?: number;
}

interface MusicPlayerProps {
    tracks: Track[];
    isGlobal?: boolean;
}

const MusicPlayer = ({ tracks, isGlobal = false }: MusicPlayerProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const hasRestoredPosition = useRef(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlayerReady, setIsPlayerReady] = useState(false);
    const [isBuffering, setIsBuffering] = useState(false);
    const [shouldLoadYT, setShouldLoadYT] = useState(false);
    
    const playerRef = useRef<any>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const pendingPlayRef = useRef(false);
    const shouldAutoPlayNextRef = useRef(false);
    const loadYTRef = useRef<(() => void) | null>(null);
    const ytRequestedRef = useRef(false);

    useEffect(() => {
        if (isGlobal) console.log('Global MusicPlayer mounted');
        return () => {
            if (isGlobal) console.log('Global MusicPlayer unmounted');
        };
    }, [isGlobal]);

    // Initial load from localStorage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedIndex = localStorage.getItem('music-current-index');
            const savedPlaying = localStorage.getItem('music-is-playing') === 'true';
            
            if (savedIndex !== null) {
                const idx = parseInt(savedIndex);
                if (idx >= 0 && idx < tracks.length) {
                    setCurrentIndex(idx);
                }
            }
            // Always start paused on page load — user must click play
            setIsPlaying(false);
        }
    }, [tracks.length]);

    // Cross-tab synchronization
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'music-current-index' && e.newValue !== null) {
                setCurrentIndex(parseInt(e.newValue));
            }
            if (e.key === 'music-is-playing') {
                setIsPlaying(e.newValue === 'true');
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Broadcast play state
    useEffect(() => {
        if (isGlobal && typeof window !== 'undefined') {
            localStorage.setItem('music-is-playing', isPlaying.toString());
        }
    }, [isPlaying, isGlobal]);

    // Intersection Observer to load YT when visible (only for global or if we want to load it early)
    useEffect(() => {
        if (!isGlobal && !shouldLoadYT) {
            observerRef.current = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    setShouldLoadYT(true);
                    observerRef.current?.disconnect();
                }
            }, { threshold: 0.1 });

            if (containerRef.current) {
                observerRef.current.observe(containerRef.current);
            }
        } else if (isGlobal) {
            setShouldLoadYT(true);
        }

        return () => observerRef.current?.disconnect();
    }, [shouldLoadYT, isGlobal]);

    const currentTrack = tracks[currentIndex];

    // YT API Loading Logic (ONLY FOR GLOBAL)
    useEffect(() => {
        if (!isGlobal || !shouldLoadYT || !tracks || tracks.length === 0) return;

        const initializePlayer = () => {
            if (playerRef.current && playerRef.current.loadVideoById) {
                playerRef.current.loadVideoById({
                    videoId: currentTrack.videoId,
                    startSeconds: currentTrack.startTime || 0
                });
                if (!isPlaying) playerRef.current.pauseVideo();
                return;
            }

            playerRef.current = new window.YT.Player(`youtube-player-shared`, {
                host: 'https://www.youtube-nocookie.com',
                videoId: currentTrack.videoId,
                playerVars: {
                    autoplay: 0,
                    controls: 0,
                    disablekb: 1,
                    fs: 0,
                    iv_load_policy: 3,
                    modestbranding: 1,
                    rel: 0,
                    showinfo: 0,
                    start: currentTrack.startTime || 0,
                    enablejsapi: 1,
                    origin: typeof window !== 'undefined' ? window.location.origin : ''
                },
                events: {
                    onReady: (event: any) => {
                        const iframe = event.target.getIframe();
                        if (iframe) {
                            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure');
                            iframe.setAttribute('title', 'YouTube Music Player');
                        }
                        lastVideoId.current = currentTrack.videoId;
                        setDuration(event.target.getDuration());
                        setIsPlayerReady(true);
                        // Signal ready to UI components
                        window.dispatchEvent(new CustomEvent('music-status-update', { 
                            detail: { isPlayerReady: true } 
                        }));
                        if (pendingPlayRef.current) {
                            pendingPlayRef.current = false;
                            setIsBuffering(true);
                            event.target.playVideo();
                        }
                    },
                    onStateChange: (event: any) => {
                        if (event.data === 1) {
                            setIsPlaying(true);
                            setIsBuffering(false);
                        } else if (event.data === 3) {
                            setIsPlaying(false);
                            setIsBuffering(true);
                        } else if (event.data === 0) {
                            shouldAutoPlayNextRef.current = true;
                            setIsPlaying(false);
                            setIsBuffering(true);
                            handleNext();
                        } else if (event.data === 2 || event.data === 5) {
                            setIsPlaying(false);
                            setIsBuffering(false);
                        }
                    }
                }
            });
        };

        const loadYT = () => {
            if (ytRequestedRef.current) return;
            ytRequestedRef.current = true;
            if (!window.YT) {
                const tag = document.createElement('script');
                tag.src = 'https://www.youtube.com/iframe_api';
                const firstScriptTag = document.getElementsByTagName('script')[0];
                firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
                window.onYouTubeIframeAPIReady = initializePlayer;
            } else if (window.YT && window.YT.Player) {
                initializePlayer();
            }
        };

        loadYTRef.current = loadYT;

        // Defer YouTube loading to improve LCP
        const timer = setTimeout(loadYT, 2000);
        return () => clearTimeout(timer);
    }, [shouldLoadYT, tracks, isGlobal]);

    // Handle track changes (ONLY FOR GLOBAL)
    const lastVideoId = useRef<string | null>(null);
    useEffect(() => {
        if (isGlobal && isPlayerReady && playerRef.current && playerRef.current.loadVideoById) {
            if (lastVideoId.current !== currentTrack.videoId) {
                const savedTime = localStorage.getItem('music-current-time');
                const savedIndex = localStorage.getItem('music-current-index');
                let startTime = currentTrack.startTime || 0;
                
                // If it's the same track index as saved, try to resume
                if (savedIndex !== null && parseInt(savedIndex) === currentIndex && savedTime) {
                    startTime = parseFloat(savedTime);
                }

                const shouldPlay = shouldAutoPlayNextRef.current || isPlaying;
                shouldAutoPlayNextRef.current = false;

                if (shouldPlay) {
                    setIsBuffering(true);
                    playerRef.current.loadVideoById({
                        videoId: currentTrack.videoId,
                        startSeconds: startTime
                    });
                    playerRef.current.playVideo?.();
                } else if (playerRef.current.cueVideoById) {
                    playerRef.current.cueVideoById({
                        videoId: currentTrack.videoId,
                        startSeconds: startTime
                    });
                } else {
                    playerRef.current.loadVideoById({
                        videoId: currentTrack.videoId,
                        startSeconds: startTime
                    });
                    playerRef.current.pauseVideo();
                }
                setProgress(0);
                setCurrentTime(startTime);
                lastVideoId.current = currentTrack.videoId;
            }
        }
    }, [currentIndex, isGlobal, isPlayerReady, currentTrack.videoId, currentTrack.startTime]);

    // Update progress bar and save state (ONLY FOR GLOBAL)
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isGlobal && isPlaying && playerRef.current && playerRef.current.getCurrentTime) {
            interval = setInterval(() => {
                const current = playerRef.current.getCurrentTime();
                const total = playerRef.current.getDuration();
                if (total > 0) {
                    setDuration(total);
                    setCurrentTime(current);
                    setProgress((current / total) * 100);
                    
                    // Persist state
                    localStorage.setItem('music-current-index', currentIndex.toString());
                    localStorage.setItem('music-current-time', current.toString());
                }
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, currentIndex, isGlobal]);

    // Initial Seek once ready (ONLY FOR GLOBAL)
    useEffect(() => {
        if (isGlobal && isPlayerReady && !hasRestoredPosition.current && playerRef.current && playerRef.current.seekTo) {
            const savedTime = localStorage.getItem('music-current-time');
                if (savedTime) {
                    const time = parseFloat(savedTime);
                    playerRef.current.seekTo(time, true);
                }
                hasRestoredPosition.current = true;
            }
        }, [isPlayerReady, isGlobal]);

    const togglePlay = () => {
        if (isGlobal) {
            if (!isPlayerReady || !playerRef.current) return;
            if (isPlaying) playerRef.current.pauseVideo();
            else playerRef.current.playVideo();
        } else {
            const action = isPlaying ? 'pause' : 'play';
            window.dispatchEvent(new CustomEvent('music-command', { detail: { action } }));
        }
    };

    const handleNext = () => {
        if (isGlobal) {
            if (isPlaying || isBuffering) {
                shouldAutoPlayNextRef.current = true;
            }
            setCurrentIndex((prev) => (prev + 1) % tracks.length);
        } else {
            window.dispatchEvent(new CustomEvent('music-command', { detail: { action: 'next' } }));
        }
    };

    const handlePrev = () => {
        if (isGlobal) {
            if (isPlaying || isBuffering) {
                shouldAutoPlayNextRef.current = true;
            }
            setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
        } else {
            window.dispatchEvent(new CustomEvent('music-command', { detail: { action: 'prev' } }));
        }
    };

    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isGlobal) {
            if (!isPlayerReady || !playerRef.current || !containerRef.current) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const clickedProgress = x / rect.width;
            const newTime = clickedProgress * duration;
            playerRef.current.seekTo(newTime, true);
            setCurrentTime(newTime);
            setProgress(clickedProgress * 100);
        } else {
            // UI only - send seek command if we had one, but let's keep it simple for now
        }
    };

    const formatTime = (time: number) => {
        if (!time) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    // Listen for commands (GLOBAL) or status updates (UI)
    useEffect(() => {
        if (isGlobal) {
            const handleCommand = (e: any) => {
                const { action } = e.detail;
                if (!isPlayerReady || !playerRef.current) {
                    if (action === 'play') {
                        pendingPlayRef.current = true;
                        setIsBuffering(true);
                        loadYTRef.current?.();
                    } else if (action === 'pause') {
                        pendingPlayRef.current = false;
                        setIsBuffering(false);
                    }
                    return;
                }
                switch (action) {
                    case 'play':
                        setIsBuffering(true);
                        playerRef.current.playVideo();
                        break;
                    case 'pause':
                        pendingPlayRef.current = false;
                        setIsBuffering(false);
                        playerRef.current.pauseVideo();
                        break;
                    case 'next': handleNext(); break;
                    case 'prev': handlePrev(); break;
                }
            };
            window.addEventListener('music-command', handleCommand);
            return () => window.removeEventListener('music-command', handleCommand);
        } else {
            const handleStatus = (e: any) => {
                const { title, artist, isPlaying, progress, currentTime, duration, trackIndex, isPlayerReady, isBuffering } = e.detail;
                if (isPlaying !== undefined) setIsPlaying(isPlaying);
                if (progress !== undefined) setProgress(progress);
                if (currentTime !== undefined) setCurrentTime(currentTime);
                if (duration !== undefined) setDuration(duration);
                if (trackIndex !== undefined) setCurrentIndex(trackIndex - 1);
                if (isPlayerReady !== undefined) setIsPlayerReady(isPlayerReady);
                if (isBuffering !== undefined) setIsBuffering(isBuffering);
            };
            window.addEventListener('music-status-update', handleStatus);
            return () => window.removeEventListener('music-status-update', handleStatus);
        }
    }, [isGlobal, isPlayerReady, currentIndex]);

    // Broadcast status (GLOBAL) & respond to status queries from newly mounted pages
    useEffect(() => {
        if (!isGlobal || typeof window === 'undefined') return;

        const snapshot = {
            title: currentTrack.title,
            artist: currentTrack.artist,
            videoId: currentTrack.videoId,
            isPlaying,
            progress,
            currentTime,
            duration,
            trackIndex: currentIndex + 1,
            totalTracks: tracks.length,
            isPlayerReady,
            isBuffering,
        };
        (window as any).__musicState = snapshot;

        const broadcast = () => {
            window.dispatchEvent(new CustomEvent('music-status-update', { detail: snapshot }));
        };

        broadcast();
        window.addEventListener('music-request-status', broadcast);
        return () => window.removeEventListener('music-request-status', broadcast);
    }, [isGlobal, currentIndex, isPlaying, progress, currentTime, duration, currentTrack, tracks.length, isPlayerReady, isBuffering]);

    // If global, only render the hidden player on client
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (isGlobal) {
        if (!mounted) return null;
        return (
            <div className="hidden h-0 w-0 overflow-hidden pointer-events-none" aria-hidden="true">
                <div id="youtube-player-shared"></div>
            </div>
        );
    }

    const thumbnailUrl = `https://img.youtube.com/vi/${currentTrack.videoId}/maxresdefault.jpg`;

    return (
        <div
            ref={containerRef}
            className="relative flex h-full w-full items-center gap-4 p-4 overflow-hidden group"
        >
            {/* Subtle theme-matched ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-makima-red/10 blur-[60px]"
            />

            {/* Left: Large Square Album Art */}
            <div className={`relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-2xl overflow-hidden border bg-neutral-950 shadow-xl transition-colors ${isPlaying ? 'border-red-500/40' : 'border-white/10'}`}>
                <Image
                    src={thumbnailUrl}
                    alt={currentTrack.title}
                    fill
                    sizes="128px"
                    className="object-cover"
                    onError={(e: any) => {
                        e.target.src = `https://img.youtube.com/vi/${currentTrack.videoId}/0.jpg`;
                    }}
                />
            </div>

            {/* Right: Title/Artist + Controls + Progress */}
            <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between h-full py-0.5">
                <div>
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-[10px] font-mono text-zinc-400">
                            {String(currentIndex + 1).padStart(2, '0')} / {String(tracks.length).padStart(2, '0')}
                        </span>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-mono ${isPlaying ? 'text-red-400' : 'text-zinc-400'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-zinc-600'}`} />
                            {isBuffering ? 'Loading' : isPlaying ? 'Playing' : 'Paused'}
                        </span>
                    </div>
                    <h3 className="text-white font-bold text-sm sm:text-base tracking-tight truncate">
                        {currentTrack.title}
                    </h3>
                    <p className="text-zinc-400 text-xs truncate">
                        {currentTrack.artist}
                    </p>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-3 my-1">
                    <button
                        onClick={handlePrev}
                        className="w-8 h-8 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                        aria-label="Previous track"
                    >
                        <SkipBack size={15} aria-hidden="true" />
                    </button>

                    <button
                        onClick={togglePlay}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg ${
                            isPlaying
                                ? 'bg-red-600 text-white hover:bg-red-500 shadow-red-950/40'
                                : 'bg-white text-neutral-950 hover:bg-zinc-200'
                        }`}
                        aria-label={isPlaying ? 'Pause music' : 'Play music'}
                    >
                        {isBuffering ? (
                            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                        ) : isPlaying ? (
                            <Pause size={15} fill="currentColor" aria-hidden="true" />
                        ) : (
                            <Play size={15} fill="currentColor" className="ml-0.5" aria-hidden="true" />
                        )}
                    </button>

                    <button
                        onClick={handleNext}
                        className="w-8 h-8 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                        aria-label="Next track"
                    >
                        <SkipForward size={15} aria-hidden="true" />
                    </button>
                </div>

                {/* Progress Bar + Times */}
                <div>
                    <div
                        className="min-h-[24px] flex items-center cursor-pointer group/bar"
                        onClick={handleProgressClick}
                    >
                        <div className="h-1 w-full bg-white/10 rounded-full relative overflow-hidden">
                            <div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full transition-all duration-200"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-zinc-400">
                        <span className={isPlaying ? 'text-zinc-200' : ''}>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MusicPlayer;
