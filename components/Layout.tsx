import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode, useState, useEffect } from 'react';
import { FaHome, FaFolder, FaEnvelope, FaLayerGroup, FaBriefcase, FaLinkedin, FaGithub, FaTwitter, FaMusic, FaPause, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiGmail, SiHuggingface } from 'react-icons/si';
import data from '../data/data.json';
import { Navbar, NavBody, NavItems, NavbarLogo, MobileNav, MobileNavHeader, MobileNavMenu, MobileNavToggle } from './Navbar';
import FooterCrowd from './FooterCrowd';

interface LayoutProps {
    children: ReactNode;
    title?: string;
}

const Layout = ({ children, title = data.seo.title }: LayoutProps) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Home');
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Sync with global music status
    useEffect(() => {
        const handleStatusUpdate = (e: any) => {
            setIsPlaying(e.detail.isPlaying);
        };
        window.addEventListener('music-status-update', handleStatusUpdate);
        return () => window.removeEventListener('music-status-update', handleStatusUpdate);
    }, []);

    const toggleMusic = () => {
        const action = isPlaying ? 'pause' : 'play';
        window.dispatchEvent(new CustomEvent('music-command', { detail: { action } }));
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

            {/* Global Music Aside Toggle */}
            <button
                onClick={toggleMusic}
                className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] group flex items-center"
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
            >
                <div className={`flex flex-col items-center gap-4 py-8 px-2 rounded-l-2xl border-y border-l transition-all duration-500 backdrop-blur-xl ${isPlaying ? 'bg-makima-red/20 border-makima-red/30 text-white shadow-[0_0_30px_rgba(239,68,68,0.2)]' : 'bg-white/10 border-white/20 text-white hover:text-white shadow-2xl'}`}>
                    <div className="flex flex-col gap-1 items-center">
                        {isPlaying ? (
                            <div className="flex flex-col gap-1 items-center">
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse" />
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-75" />
                                <div className="w-1 h-1 bg-white rounded-full animate-pulse delay-150" />
                            </div>
                        ) : (
                            <FaMusic size={14} className="opacity-50" />
                        )}
                    </div>

                    <span className="[writing-mode:vertical-lr] rotate-180 text-[10px] font-bold uppercase tracking-[0.4em] mt-2">
                        {isPlaying ? 'Playing' : 'Music'}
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
