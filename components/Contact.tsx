import { FaLinkedin, FaGithub, FaTwitter, FaDiscord, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

import dynamic from 'next/dynamic';
import { ExternalLink, Mail } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import MusicPlayer from './MusicPlayer';
import globalData from '../data/data.json';

const GithubContributions = dynamic(() => import('./GithubContributions'), { ssr: false });

interface ContactProps {
    data: {
        about: {
            name: string;
            image: string;
            title: string;
        };
        contact: {
            email: string;
            github: string;
            linkedin: string;
            twitter: string;
            instagram?: string;
            youtube?: string;
            cal?: string;
        };
    };
    githubStats: any;
}

const Contact = ({ data, githubStats }: ContactProps) => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mt-6">
                {/* Row 1: Activity (fit-content) + Current Status (fills remaining space) */}
                <div className="md:col-span-12 grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-4 md:gap-6">
                    <div className="bg-neutral-900/50 border border-white/5 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden group hover:border-white/10 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                            <FaGithub className="text-xl text-white" />
                            <span className="font-bold text-gray-200">Activity</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 text-zinc-400">
                                <a href={data.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                                    <FaLinkedin size={14} aria-hidden="true" />
                                </a>
                                <a href={data.contact.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-white transition-colors">
                                    <FaTwitter size={14} aria-hidden="true" />
                                </a>
                                {data.contact.instagram && (
                                    <a href={data.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors">
                                        <FaInstagram size={14} aria-hidden="true" />
                                    </a>
                                )}
                                {data.contact.youtube && (
                                    <a href={data.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white transition-colors">
                                        <FaYoutube size={14} aria-hidden="true" />
                                    </a>
                                )}
                            </div>
                            <span className="h-3 w-px bg-white/10" aria-hidden="true" />
                            <a href={data.contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                                View Github
                                <ExternalLink size={11} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="flex items-center w-full">
                        <GithubContributions githubStats={githubStats} />
                    </div>
                </div>

                    {/* Top Right: Current Status */}
                    <div className="bg-neutral-900/50 border border-white/5 rounded-3xl p-5 flex flex-col justify-between relative overflow-hidden group hover:border-white/10 transition-colors">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-makima-red/10 blur-[80px] rounded-full pointer-events-none -mr-12 -mt-12 z-[1]" />

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <h3 className="text-gray-400 text-xs font-medium mb-1">Current Status</h3>
                                <p className="text-xl font-bold text-white mb-2">Open for Freelance Work</p>
                                <div className="flex flex-wrap items-center gap-3">
                                    <Link href="/freelance" className="inline-flex items-center gap-1.5 text-xs text-makima-red hover:text-white transition-colors font-semibold">
                                        View My Freelance Work <ExternalLink size={12} />
                                    </Link>
                                    {data.contact.cal && (
                                        <a
                                            href={data.contact.cal}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white transition-colors"
                                        >
                                            Book Free Consultation <ExternalLink size={11} />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-4">
                                <div className="bg-black/20 p-3 rounded-2xl backdrop-blur-sm">
                                    <span className="block text-2xl font-bold text-makima-red mb-0.5">1+</span>
                                    <span className="text-[11px] text-gray-400 uppercase tracking-wider">Years Exp.</span>
                                </div>
                                <div className="bg-black/20 p-3 rounded-2xl backdrop-blur-sm">
                                    <span className="block text-2xl font-bold text-makima-red mb-0.5">6+</span>
                                    <span className="text-[11px] text-gray-400 uppercase tracking-wider">Projects</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 2 Left (6 cols): Music Player + Compact Mail Strip */}
                <div className="md:col-span-6 h-full flex flex-col gap-3">
                    <div className="flex-1 bg-neutral-900/50 border border-white/5 hover:border-white/10 rounded-3xl overflow-hidden group transition-colors">
                        <MusicPlayer tracks={globalData.music} />
                    </div>

                    <a
                        href={`mailto:${data.contact.email}`}
                        className="flex items-center justify-between gap-4 bg-neutral-900/50 hover:bg-neutral-900 border border-white/10 hover:border-white/20 rounded-2xl px-5 py-3.5 transition-colors group"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <Mail size={16} className="text-zinc-400 group-hover:text-white shrink-0 transition-colors" aria-hidden="true" />
                            <span className="text-sm font-medium text-white truncate">{data.contact.email}</span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 bg-white group-hover:bg-zinc-200 px-3.5 py-1.5 rounded-xl shrink-0 transition-colors">
                            Send Email
                            <ExternalLink size={12} aria-hidden="true" />
                        </span>
                    </a>
                </div>

                {/* Row 2 Mid (3 cols): Profile */}
                <div className="md:col-span-3 self-start bg-neutral-900/50 border border-white/5 rounded-3xl p-4 flex flex-col relative overflow-hidden group hover:border-white/10 transition-colors">
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                        <Image src={data.about.image} alt={data.about.name} fill sizes="(max-width: 768px) 100vw, 320px" className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-lg font-bold text-white leading-tight">{data.about.name}</h3>
                            <p className="text-xs text-gray-300 truncate">{data.about.title}</p>
                        </div>
                    </div>
                </div>

                {/* Row 2 Right (3 cols): Socials Grid */}
                <div className="md:col-span-3 self-start grid grid-cols-2 gap-4">
                    <a href={data.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="bg-[#0a66c2] rounded-3xl flex items-center justify-center relative overflow-hidden group hover:opacity-90 transition-opacity aspect-square">
                        <FaLinkedin className="text-3xl text-white" />
                        <ExternalLink className="absolute top-2 right-2 text-white/50 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href={data.contact.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="bg-black border border-white/10 rounded-3xl flex items-center justify-center relative overflow-hidden group hover:bg-neutral-900 transition-colors aspect-square">
                        <FaTwitter className="text-3xl text-white" />
                        <ExternalLink className="absolute top-2 right-2 text-white/50 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href={data.contact.instagram || "#"} target="_blank" rel="noreferrer" aria-label="Instagram" className="bg-[#e1306c] rounded-3xl flex items-center justify-center relative overflow-hidden group hover:opacity-90 transition-opacity aspect-square">
                        <FaInstagram className="text-3xl text-white" />
                        <ExternalLink className="absolute top-2 right-2 text-white/50 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <a href={data.contact.youtube || "#"} target="_blank" rel="noreferrer" aria-label="YouTube" className="bg-[#ff0000] rounded-3xl flex items-center justify-center relative overflow-hidden group hover:opacity-90 transition-opacity aspect-square">
                        <FaYoutube className="text-3xl text-white" />
                        <ExternalLink className="absolute top-2 right-2 text-white/50 w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Contact;
