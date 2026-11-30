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

                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1 text-zinc-400">
                                    <a href={data.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                                        <FaLinkedin size={14} aria-hidden="true" />
                                    </a>
                                    <a href={data.contact.twitter} target="_blank" rel="noreferrer" aria-label="Twitter" className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                                        <FaTwitter size={14} aria-hidden="true" />
                                    </a>
                                    {data.contact.instagram && (
                                        <a href={data.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                                            <FaInstagram size={14} aria-hidden="true" />
                                        </a>
                                    )}
                                    {data.contact.youtube && (
                                        <a href={data.contact.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="inline-flex items-center justify-center min-w-[32px] min-h-[32px] p-1.5 rounded-lg hover:text-white hover:bg-white/5 transition-colors">
                                            <FaYoutube size={14} aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                                <span className="h-3 w-px bg-white/10" aria-hidden="true" />
                                <a href={data.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="inline-flex items-center gap-1 min-h-[32px] px-1.5 py-1 text-xs text-zinc-300 hover:text-white transition-colors">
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
                                    <Link href="/freelance" aria-label="Freelance Projects" className="inline-flex items-center gap-1.5 min-h-[32px] py-1 text-xs text-makima-red hover:text-white transition-colors font-semibold">
                                        View My Freelance Work <ExternalLink size={12} aria-hidden="true" />
                                    </Link>
                                    {data.contact.cal && (
                                        <a
                                            href={data.contact.cal}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 min-h-[32px] py-1 text-xs text-zinc-300 hover:text-white transition-colors"
                                        >
                                            Book Free Consultation <ExternalLink size={11} aria-hidden="true" />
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

                {/* Row 2: Music Player (5 cols) | Profile + Mail (3 cols) | Diagonal Socials Strip (4 cols) */}
                <div className="md:col-span-5 md:h-[168px] bg-neutral-900/50 border border-white/5 hover:border-white/10 rounded-3xl overflow-hidden transition-colors">
                    <MusicPlayer tracks={globalData.music} />
                </div>

                {/* Row 2 Mid (4 cols): Flush Bottom-Left Portrait + Big Email */}
                <a
                    href={`mailto:${data.contact.email}`}
                    aria-label="Email Amber Bisht"
                    className="md:col-span-4 md:h-[168px] min-h-[150px] bg-neutral-900/50 border border-white/5 hover:border-white/20 rounded-3xl relative overflow-hidden flex items-center justify-end pr-6 pl-36 transition-colors group"
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-makima-red/10 blur-[60px]"
                    />
                    <div className="absolute bottom-0 left-1 w-36 h-[156px] pointer-events-none select-none">
                        <Image
                            src="/hero-portrait.webp"
                            alt={data.about.name}
                            fill
                            sizes="144px"
                            className="object-contain object-bottom"
                        />
                    </div>
                    <div className="relative z-10 flex flex-col items-end text-right gap-1.5 min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                            Get in touch
                        </span>
                        <span className="text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-makima-red transition-colors break-all">
                            {data.contact.email}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-300 group-hover:text-white transition-colors">
                            Send Email <ExternalLink size={11} aria-hidden="true" />
                        </span>
                    </div>
                </a>

                {/* Row 2 Right (3 cols): Diagonal-Sliced Socials Strip */}
                <div className="md:col-span-3 h-[140px] md:h-[168px] rounded-3xl border border-white/10 bg-neutral-950 overflow-hidden flex">
                    {[
                        {
                            name: 'X',
                            label: 'Twitter',
                            href: data.contact.twitter,
                            icon: FaTwitter,
                            bg: 'bg-neutral-900 hover:bg-neutral-800',
                        },
                        {
                            name: 'LinkedIn',
                            label: 'LinkedIn',
                            href: data.contact.linkedin,
                            icon: FaLinkedin,
                            bg: 'bg-[#0a66c2] hover:brightness-110',
                        },
                        {
                            name: 'IG',
                            label: 'Instagram',
                            href: data.contact.instagram || '#',
                            icon: FaInstagram,
                            bg: 'bg-[#be185d] hover:brightness-110',
                        },
                        {
                            name: 'GitHub',
                            label: 'GitHub',
                            href: data.contact.github,
                            icon: FaGithub,
                            bg: 'bg-neutral-800 hover:bg-neutral-700',
                        },
                    ].map((item, idx, arr) => {
                        const isFirst = idx === 0;
                        const isLast = idx === arr.length - 1;
                        const clipPath = isFirst
                            ? 'polygon(0 0, 100% 0, calc(100% - 20px) 100%, 0 100%)'
                            : isLast
                                ? 'polygon(20px 0, 100% 0, 100% 100%, 0 100%)'
                                : 'polygon(20px 0, 100% 0, calc(100% - 20px) 100%, 0 100%)';

                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={item.label}
                                style={{ clipPath }}
                                className={`relative flex-1 h-full flex flex-col items-center justify-center gap-1.5 text-white transition-all duration-300 hover:flex-[1.35] ${!isFirst ? '-ml-[19px]' : ''
                                    } ${item.bg}`}
                            >
                                <item.icon size={20} aria-hidden="true" />
                                <span className="text-[10px] font-mono uppercase tracking-wider text-white">
                                    {item.name}
                                </span>
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Contact;
