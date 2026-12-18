import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';

import Image from 'next/image';
import Link from 'next/link';
import { SpotlightCard } from './MotionPrimitives';

interface HeroProps {
    data: {
        about: {
            name: string;
            title: string;
            description: string;
            location?: string;
        };
        contact: {
            github: string;
            linkedin: string;
            twitter: string;
            email: string;
            instagram?: string;
            youtube?: string;
            huggingface?: string;
        };
    };
}

const Hero = ({ data }: HeroProps) => {

    const socialLinks = [
        {
            name: 'LinkedIn',
            icon: FaLinkedin,
            url: data.contact.linkedin,
            color: '#0a66c2',
        },
        {
            name: 'Twitter',
            icon: FaTwitter,
            url: data.contact.twitter,
            color: '#1da1f2',
        },
        {
            name: 'Instagram',
            icon: FaInstagram,
            url: data.contact.instagram || '#',
            color: '#e1306c',
        },
        {
            name: 'YouTube',
            icon: FaYoutube,
            url: data.contact.youtube || '#',
            color: '#ff0000',
        },
        {
            name: 'HuggingFace',
            icon: SiHuggingface,
            url: data.contact.huggingface || '#',
            color: '#ff9d00',
        },
        {
            name: 'GitHub',
            icon: FaGithub,
            url: data.contact.github,
            color: '#333333',
        }
    ];

    return (
        <section className="relative min-h-[60vh] flex flex-col items-center justify-center py-8 px-4 md:px-8 max-w-7xl mx-auto">
            {/* Top Header Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full max-w-7xl">

                {/* 1. Profile Image Card (Tall) */}
                <SpotlightCard immediate delay={0.04} className="md:col-span-1 md:row-span-2 bg-neutral-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm flex items-center justify-center group outline outline-1 outline-white/5 w-full max-w-sm mx-auto md:max-w-none md:mx-0">
                    <div className="relative w-52 h-52 md:w-52 md:h-52 overflow-hidden rounded-2xl z-10 border border-white/10 shadow-2xl">
                        <Image
                            src="/amberbisht.webp"
                            alt={data.about.name}
                            fill
                            sizes="(max-width: 768px) 200px, 200px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            priority
                            quality={60}
                        />
                    </div>
                </SpotlightCard>

                {/* 2. Personal Data Card */}
                <SpotlightCard immediate delay={0.1} className="md:col-span-3 bg-neutral-900/50 border border-white/5 rounded-3xl p-8 backdrop-blur-sm flex flex-col justify-center">
                    <div className="relative z-10">
                        <div className="flex items-center gap-6 mb-2">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter uppercase">
                                {data.about.name}
                            </h1>
                        </div>

                        <div className="flex items-center gap-2 text-xs sm:text-sm md:text-sm lg:text-base text-white/90 font-mono">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0" />
                            <div className="uppercase tracking-widest font-bold">{data.about.title}</div>
                        </div>
                    </div>
                </SpotlightCard>

                {/* 3. Social Icons Card */}
                <SpotlightCard immediate delay={0.16} className="md:col-span-1 bg-neutral-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                    <div className="relative z-10 flex justify-around items-center w-full h-full">
                        {socialLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    ['--brand-color' as any]: link.color,
                                    ...(link.name === 'GitHub' ? { ['--brand-icon-color' as any]: '#ffffff' } : {}),
                                }}
                                className="social-brand-btn w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-115 hover:-translate-y-0.5 focus:scale-115 outline-none"
                                aria-label={link.name}
                                title={link.name}
                            >
                                <link.icon size={16} aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </SpotlightCard>

                {/* 4. Quick Actions Card */}
                <SpotlightCard immediate delay={0.22} className="md:col-span-2 bg-neutral-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-sm flex items-center gap-4">
                    <Link
                        href="/blog"
                        className="relative z-10 flex-1 bg-neutral-100 text-neutral-950 font-bold py-3 px-6 rounded-2xl text-center hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 uppercase text-sm tracking-widest"
                    >
                        Read Blog
                    </Link>
                    <a
                        href={`mailto:${data.contact.email}`}
                        className="gmail-contact-btn relative z-10 flex-1 bg-neutral-800/50 text-white font-bold py-3 px-6 rounded-2xl text-center border border-white/10 hover:border-white/30 transition-all duration-300 active:scale-95 uppercase text-sm tracking-widest overflow-hidden"
                    >
                        <span
                            aria-hidden="true"
                            className="gmail-sw-wipe absolute inset-0 pointer-events-none"
                        />
                        <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                            Contact Me
                        </span>
                    </a>
                </SpotlightCard>

                {/* 5. Description Card */}
                <SpotlightCard immediate delay={0.28} className="md:col-span-4 bg-neutral-900/50 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-sm group">
                    <div className="relative z-10 space-y-3 text-sm md:text-base lg:text-lg font-mono leading-relaxed text-white">
                        {(data.about.description || "").split('\n\n').map((paragraph: string, idx: number) => (
                            <p key={idx} className="leading-relaxed">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </SpotlightCard>

            </div>

            {/* Background elements - Subtle red glow at edges */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-makima-red/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-makima-red/5 blur-[120px] rounded-full pointer-events-none" />
        </section>
    );
};

export default Hero;
