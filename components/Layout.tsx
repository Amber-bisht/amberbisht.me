import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode, useState, useEffect, useRef } from 'react';
import { FaHome, FaFolder, FaEnvelope, FaLayerGroup, FaBriefcase, FaLinkedin, FaGithub, FaTwitter, FaMusic, FaPause, FaPlay, FaStepBackward, FaStepForward, FaSpinner, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiGmail, SiHuggingface } from 'react-icons/si';
import data from '../data/data.json';
import { Navbar, NavBody, NavItems, NavbarLogo, MobileNav, MobileNavHeader, MobileNavMenu, MobileNavToggle } from './Navbar';
import FooterCrowd from './FooterCrowd';
import { extractYouTubePalette, AlbumPalette } from '../utils/albumColors';
import { ScrollProgressBar } from './MotionPrimitives';

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout = ({ children, title = data.seo.title }: LayoutProps) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [trackInfo, setTrackInfo] = useState<{ title: string; artist: string; videoId?: string; progress: number }>({
        title: data.music?.[0]?.title || 'Music',
        artist: data.music?.[0]?.artist || '',
        videoId: data.music?.[0]?.videoId,
        progress: 0,
    });
    const [albumPalette, setAlbumPalette] = useState<AlbumPalette>(['#ff2e93', '#a855f7', '#ef4444']);
    const waveRefs = useRef<(HTMLDivElement | null)[]>([]);
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Sync glow colors with the active track's album art (Lumn-style)
    useEffect(() => {
        let cancelled = false;
        extractYouTubePalette(trackInfo.videoId).then((palette) => {
            if (!cancelled) setAlbumPalette(palette);
        });
        return () => {
            cancelled = true;
        };
    }, [trackInfo.videoId]);

    // Drive real-time music-flow wave motion (up/down/left/right) while playing
    useEffect(() => {
        if (!isPlaying || typeof window === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        let rafId = 0;
        const animate = (now: number) => {
            const t = now * 0.001;
            const beatRaw = Math.sin(t * 4.2) * 0.6 + Math.sin(t * 2.1 + 1.1) * 0.4;
            const beat = Math.pow(Math.max(0, beatRaw), 2);

            waveRefs.current.forEach((el, idx) => {
                if (!el) return;
                const isVertical = idx >= 6;
                const phase = idx * 1.37;
                const flow = 0.5 + 0.5 * Math.sin(t * (2.3 + (idx % 4) * 0.65) + phase);
                const drift = Math.sin(t * (0.95 + (idx % 3) * 0.25) + phase) * 28;
                const surge = 0.65 + flow * 1.05 + beat * 0.55;
                const opacity = Math.min(1, 0.55 + flow * 0.28 + beat * 0.22);

                if (isVertical) {
                    el.style.transform = `translate3d(0, ${drift.toFixed(2)}%, 0) scaleX(${surge.toFixed(3)})`;
                } else {
                    el.style.transform = `translate3d(${drift.toFixed(2)}%, 0, 0) scaleY(${surge.toFixed(3)})`;
                }
                el.style.opacity = opacity.toFixed(3);
            });

            rafId = requestAnimationFrame(animate);
        };

        rafId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafId);
    }, [isPlaying]);

    // Sync with global music status
    useEffect(() => {
        const handleStatusUpdate = (e: any) => {
            if (e.detail.isPlaying !== undefined) {
                setIsPlaying(e.detail.isPlaying);
                if (e.detail.isPlaying) setIsLoading(false);
            }
            if (e.detail.isBuffering !== undefined) {
                setIsLoading(Boolean(e.detail.isBuffering));
            }
            if (e.detail.title !== undefined || e.detail.progress !== undefined) {
                setTrackInfo((prev) => ({
                    title: e.detail.title ?? prev.title,
                    artist: e.detail.artist ?? prev.artist,
                    videoId: e.detail.videoId ?? prev.videoId,
                    progress: e.detail.progress ?? prev.progress,
                }));
            }
        };
        // Hydrate immediately from global music state on route transitions
        const snapshot = (window as any).__musicState;
        if (snapshot) {
            handleStatusUpdate({ detail: snapshot });
        } else {
            window.dispatchEvent(new CustomEvent('music-request-status'));
        }

        window.addEventListener('music-status-update', handleStatusUpdate);
        return () => window.removeEventListener('music-status-update', handleStatusUpdate);
    }, []);

    const sendMusicCommand = (action: 'play' | 'pause' | 'next' | 'prev') => {
        window.dispatchEvent(new CustomEvent('music-command', { detail: { action } }));
    };

    const toggleMusic = () => {
        if (isPlaying || isLoading) {
            setIsLoading(false);
            sendMusicCommand('pause');
        } else {
            setIsLoading(true);
            sendMusicCommand('play');
        }
    };

    const navItems = [
        { name: 'Home', icon: FaHome, href: '/#' },
        { name: 'Projects', icon: FaFolder, href: '/#projects' },
        { name: 'Blog', icon: FaLayerGroup, href: '/blog' },
        { name: 'Freelance', icon: FaBriefcase, href: '/freelance' },
        { name: 'Tech Stack', icon: FaLayerGroup, href: '/#techstack' },
        { name: 'Contact', icon: FaEnvelope, href: '/#contact' },
    ];

    return (
        <div className="min-h-screen bg-neutral-950 text-zinc-100 relative selection:bg-makima-gold selection:text-neutral-950 transition-colors duration-300 overflow-x-clip w-full max-w-[100vw]">
            <ScrollProgressBar />

            {/* Layered Atmospheric Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
                {/* Base Layer */}
                <div className="absolute inset-0 bg-neutral-950" />




                {/* Vertical Scanline Beam */}
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-transparent via-red-500/5 to-transparent animate-scanline z-[5]" />

                {/* Structural Grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-100" />

                {/* Cinematic Noise */}
                <div className="absolute inset-0 bg-noise opacity-[0.08] mix-blend-overlay" />

                {/* Gradient Fades */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
            </div>





            <Head>
                <title>{title}</title>

                <meta name="description" content={data.seo.description} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="author" content={data.seo.author} />
                <meta name="keywords" content={data.seo.keywords} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={data.seo.siteUrl} />
                <meta property="og:title" content={data.seo.ogTitle} />
                <meta property="og:description" content={data.seo.ogDescription} />
                <meta property="og:image" content={data.seo.ogImage} />
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content={data.seo.siteUrl} />
                <meta property="twitter:title" content={data.seo.ogTitle} />
                <meta property="twitter:description" content={data.seo.ogDescription} />
                <meta property="twitter:image" content={data.seo.ogImage} />
                <link rel="canonical" href={data.seo.siteUrl} />
                <link rel="icon" href="/favicon.ico" />

                {/* Structured Data (JSON-LD) for Google Knowledge Graph / Panel */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            "name": data.about.name,
                            "url": data.seo.siteUrl,
                            "gender": data.about.gender,
                            "jobTitle": data.about.title,
                            "description": data.about.description,
                            "address": {
                                "@type": "PostalAddress",
                                "addressCountry": data.contact.location
                            },
                            "sameAs": [
                                data.contact.linkedin,
                                data.contact.github,
                                data.contact.twitter,
                                data.contact.instagram,
                                data.contact.youtube,
                                (data.contact as any).huggingface
                            ].filter(Boolean)
                        })
                    }}
                />
            </Head>

            {/* Dynamic Precision Navbar */}
            <Navbar>
                {/* Desktop View */}
                <NavBody visible={false}>
                    <NavbarLogo visible={false} />
                    <NavItems
                        items={navItems.map(item => ({ name: item.name, link: item.href }))}
                        onItemClick={() => setIsMenuOpen(false)}
                    />
                    <div className="flex items-center gap-4 relative">
                    </div>
                </NavBody>

                {/* Mobile View */}
                <MobileNav visible={false}>
                    <MobileNavHeader>
                        <NavbarLogo visible={false} />
                        <MobileNavToggle
                            isOpen={isMenuOpen}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        />
                    </MobileNavHeader>
                    <MobileNavMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
                        <div className="flex flex-col gap-6 w-full py-4 text-center items-center">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => {
                                        setActiveTab(item.name);
                                        setIsMenuOpen(false);
                                    }}
                                    className="text-2xl font-bold text-white hover:text-zinc-400 transition-colors uppercase tracking-widest"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </MobileNavMenu>
                </MobileNav>
            </Navbar>

            <main className="relative z-10 pt-12 md:pt-16">
                {children}
            </main>

            <footer className="site-footer relative z-10 mt-20">
                <div className="footer-strip">
                    <div className="footer-wrap footer-strip-inner">
                        <Link href="/" className="footer-strip-brand">
                            {data.about.name}
                        </Link>

                        <nav aria-label="Footer navigation" className="footer-strip-nav">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    aria-label={item.href === '/freelance' ? 'Freelance Projects' : undefined}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </nav>

                        <div className="footer-strip-socials">
                            <a href={data.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <FaLinkedin size={16} aria-hidden="true" />
                            </a>
                            <a href={data.contact.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                                <FaTwitter size={16} aria-hidden="true" />
                            </a>
                            {data.contact.instagram && (
                                <a href={data.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                                    <FaInstagram size={16} aria-hidden="true" />
                                </a>
                            )}
                            {data.contact.youtube && (
                                <a href={data.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
                                    <FaYoutube size={16} aria-hidden="true" />
                                </a>
                            )}
                            {(data.contact as any).huggingface && (
                                <a href={(data.contact as any).huggingface} target="_blank" rel="noreferrer" aria-label="HuggingFace">
                                    <SiHuggingface size={16} aria-hidden="true" />
                                </a>
                            )}
                            <a href={data.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                                <FaGithub size={16} aria-hidden="true" />
                            </a>
                            <a href={`mailto:${data.contact.email}`} aria-label="Email Amber Bisht">
                                <SiGmail size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>

                <FooterCrowd />
            </footer>

            {/* Music Playing Screen-Edge Irregular Waves (Lumn-style Album Color Sync) */}
            <div
                aria-hidden="true"
                style={{
                    ['--lumn-c1' as any]: albumPalette[0],
                    ['--lumn-c2' as any]: albumPalette[1],
                    ['--lumn-c3' as any]: albumPalette[2],
                }}
                className={`fixed inset-0 pointer-events-none z-[120] overflow-hidden lumn-glow-root ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
            >
                {/* Subtle inner bezel highlight */}
                <div className="absolute inset-0 lumn-edge-wash" />

                {/* Top irregular waves */}
                <div
                    ref={(el) => { waveRefs.current[0] = el; }}
                    className="absolute -top-8 left-[2%] w-[42vw] h-[64px] rounded-[45%_55%_60%_40%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 0%, var(--lumn-c1), transparent 68%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[1] = el; }}
                    className="absolute -top-10 left-[32%] w-[46vw] h-[74px] rounded-[60%_40%_45%_55%] blur-[18px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 0%, var(--lumn-c2), transparent 66%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[2] = el; }}
                    className="absolute -top-7 right-[2%] w-[38vw] h-[60px] rounded-[40%_60%_50%_50%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 0%, var(--lumn-c3), transparent 68%)' }}
                />

                {/* Bottom irregular waves */}
                <div
                    ref={(el) => { waveRefs.current[3] = el; }}
                    className="absolute -bottom-8 left-[4%] w-[42vw] h-[64px] rounded-[55%_45%_40%_60%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 100%, var(--lumn-c3), transparent 68%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[4] = el; }}
                    className="absolute -bottom-10 left-[30%] w-[46vw] h-[76px] rounded-[42%_58%_55%_45%] blur-[18px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 100%, var(--lumn-c1), transparent 66%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[5] = el; }}
                    className="absolute -bottom-7 right-[3%] w-[40vw] h-[60px] rounded-[62%_38%_48%_52%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 50% 100%, var(--lumn-c2), transparent 68%)' }}
                />

                {/* Left irregular waves */}
                <div
                    ref={(el) => { waveRefs.current[6] = el; }}
                    className="absolute top-[8%] -left-8 w-[64px] h-[46vh] rounded-[45%_55%_60%_40%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 0% 50%, var(--lumn-c2), transparent 68%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[7] = el; }}
                    className="absolute bottom-[6%] -left-8 w-[68px] h-[50vh] rounded-[60%_40%_45%_55%] blur-[18px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 0% 50%, var(--lumn-c1), transparent 68%)' }}
                />

                {/* Right irregular waves */}
                <div
                    ref={(el) => { waveRefs.current[8] = el; }}
                    className="absolute top-[10%] -right-8 w-[64px] h-[48vh] rounded-[40%_60%_50%_50%] blur-[16px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 100% 50%, var(--lumn-c3), transparent 68%)' }}
                />
                <div
                    ref={(el) => { waveRefs.current[9] = el; }}
                    className="absolute bottom-[8%] -right-8 w-[68px] h-[46vh] rounded-[55%_45%_40%_60%] blur-[18px] will-change-transform"
                    style={{ background: 'radial-gradient(ellipse at 100% 50%, var(--lumn-c2), transparent 68%)' }}
                />
            </div>

            {/* Floating Bottom Now-Playing Pill */}
            <div
                className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-[115] transition-all duration-300 ${
                    isPlaying || isLoading
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
            >
                <div className="relative flex items-center gap-3 px-3 py-2 rounded-full bg-neutral-900/85 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.65)] overflow-hidden max-w-[92vw]">
                    {trackInfo.videoId && (
                        <img
                            src={`https://img.youtube.com/vi/${trackInfo.videoId}/default.jpg`}
                            alt={trackInfo.title}
                            className={`w-8 h-8 rounded-full object-cover border border-white/15 shrink-0 ${isPlaying ? 'animate-spin-slow' : ''}`}
                        />
                    )}
                    <div className="min-w-0 max-w-[140px] sm:max-w-[200px] pr-1">
                        <p className="text-xs font-semibold text-white truncate leading-tight">
                            {trackInfo.title}
                        </p>
                        <p className="text-[10px] font-mono text-zinc-400 truncate leading-tight">
                            {isLoading && !isPlaying ? 'Loading...' : trackInfo.artist}
                        </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                        <button
                            onClick={() => sendMusicCommand('prev')}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                            aria-label="Previous track"
                        >
                            <FaStepBackward size={11} aria-hidden="true" />
                        </button>
                        <button
                            onClick={toggleMusic}
                            className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-neutral-950 hover:bg-zinc-200 transition-transform active:scale-95"
                            aria-label={isPlaying ? 'Pause music' : 'Play music'}
                        >
                            {isLoading && !isPlaying ? (
                                <FaSpinner size={12} className="animate-spin" aria-hidden="true" />
                            ) : isPlaying ? (
                                <FaPause size={11} aria-hidden="true" />
                            ) : (
                                <FaPlay size={11} className="ml-0.5" aria-hidden="true" />
                            )}
                        </button>
                        <button
                            onClick={() => sendMusicCommand('next')}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                            aria-label="Next track"
                        >
                            <FaStepForward size={11} aria-hidden="true" />
                        </button>
                    </div>
                    <div
                        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-red-500 transition-all duration-300"
                        style={{ width: `${trackInfo.progress}%` }}
                    />
                </div>
            </div>

            {/* Global Music Aside Toggle */}
            <button
                onClick={toggleMusic}
                className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] group flex items-center"
                aria-label={isPlaying ? "Pause background music" : isLoading ? "Loading background music" : "Play background music"}
                aria-busy={isLoading}
            >
                <div className={`flex flex-col items-center gap-4 py-8 px-2 rounded-l-2xl border-y border-l transition-all duration-500 backdrop-blur-xl ${isPlaying ? 'bg-makima-red/20 border-makima-red/30 text-white shadow-[0_0_30px_rgba(239,68,68,0.2)]' : isLoading ? 'bg-makima-red/10 border-makima-red/30 text-white shadow-[0_0_20px_rgba(239,68,68,0.15)]' : 'bg-white/10 border-white/20 text-white hover:text-white shadow-2xl'}`}>
                    <div className="flex flex-col gap-1 items-center">
                        {isPlaying ? (
                            <div className="flex flex-col gap-1 items-center">
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-75" />
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-150" />
                            </div>
                        ) : isLoading ? (
                            <FaSpinner size={14} className="animate-spin text-white/90" aria-hidden="true" />
                        ) : (
                            <FaMusic size={14} className="opacity-50" />
                        )}
                    </div>

                    <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-bold uppercase tracking-[0.4em] mt-2">
                        {isPlaying ? 'Playing' : isLoading ? 'Loading' : 'Music'}
                    </span>

                    {isPlaying && (
                        <div className="mt-2 text-white/80 scale-75">
                            <FaPause size={12} />
                        </div>
                    )}
                </div>
            </button>
        </div>
    );
};

export default Layout;
