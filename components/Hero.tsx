import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiHuggingface } from 'react-icons/si';

interface HeroProps {
  data: {
    about: {
      name: string;
      title: string;
      description?: string;
      location?: string;
      fallbackRepos?: number;
    };
    contact: {
      github: string;
      linkedin: string;
      twitter: string;
      email: string;
      cal?: string;
      instagram?: string;
      youtube?: string;
      huggingface?: string;
    };
  };
}

const Hero = ({ data }: HeroProps) => {
  const calUrl = data.contact.cal || `mailto:${data.contact.email}`;
  const socialLinks = [
    { name: 'LinkedIn', icon: FaLinkedin, url: data.contact.linkedin },
    { name: 'Twitter', icon: FaTwitter, url: data.contact.twitter },
    { name: 'GitHub', icon: FaGithub, url: data.contact.github },
    ...(data.contact.instagram ? [{ name: 'Instagram', icon: FaInstagram, url: data.contact.instagram }] : []),
    ...(data.contact.youtube ? [{ name: 'YouTube', icon: FaYoutube, url: data.contact.youtube }] : []),
    ...(data.contact.huggingface ? [{ name: 'HuggingFace', icon: SiHuggingface, url: data.contact.huggingface }] : []),
  ];

  return (
    <section className="relative py-8 md:py-12 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="relative w-full bg-neutral-900/50 text-white rounded-3xl border border-white/10 shadow-2xl backdrop-blur-sm overflow-hidden min-h-[540px] md:min-h-[580px] flex flex-col justify-between p-6 sm:p-8 md:p-10">
        {/* Background depth: watermark, concentric ring, and ambient glow */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[22vw] md:text-[180px] font-extrabold tracking-tighter text-white/[0.03] leading-none whitespace-nowrap"
        >
          AMBER.
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-60px] left-1/2 -translate-x-1/2 w-[380px] h-[380px] md:w-[440px] md:h-[440px] rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-white/[0.05] blur-3xl"
        />

        {/* Floating Action Pills */}
        <div className="relative z-10 flex flex-col gap-2.5">
          <div className="flex flex-col items-center gap-1.5">
            <Link
              href="/blog"
              className="group inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white text-white hover:text-neutral-950 border border-white/15 rounded-xl px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-200 w-full sm:w-auto"
            >
              <span>Check out blogs</span>
              <ArrowUpRight size={15} className="opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
            </Link>
            <span className="hidden md:inline-block text-[11px] font-mono text-zinc-400">
              Notes on system design, bots &amp; security
            </span>
          </div>

          {/* Mid Floating Pills */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-center md:justify-between gap-2.5 md:mt-12 md:px-4 lg:px-10">
            <div className="flex flex-col items-center md:items-start gap-2 w-full sm:w-auto">
              <a
                href={`mailto:${data.contact.email}`}
                aria-label="Email Amber Bisht"
                className="group inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white text-white hover:text-neutral-950 border border-white/15 rounded-xl px-6 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-200 w-full sm:w-auto"
              >
                <span>Contact me</span>
                <ArrowUpRight size={15} className="opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </a>
              <span className="hidden md:inline-block text-[11px] font-mono text-zinc-400 px-1">
                Open to SDE roles &amp; engineering collabs
              </span>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2 w-full sm:w-auto">
              <a
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white text-white hover:text-neutral-950 border border-white/15 rounded-xl px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-200 text-center w-full sm:w-auto md:max-w-[260px] leading-snug"
              >
                <span>Book 15 min consultation for project</span>
                <ArrowUpRight size={15} className="shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
              </a>
              <span className="hidden md:inline-block text-[11px] font-mono text-zinc-400 px-1">
                Free 15-min call on scope, AI &amp; architecture
              </span>
            </div>
          </div>
        </div>

        {/* Center-Bottom Transparent Portrait */}
        <div className="relative mx-auto mt-6 md:mt-0 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 md:w-[370px] md:h-[370px] pointer-events-none select-none z-0">
          <Image
            src="/hero-portrait.webp"
            alt={data.about.name}
            fill
            sizes="(max-width: 768px) 256px, 370px"
            className="object-contain object-bottom drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
            priority
            fetchPriority="high"
          />
        </div>

        {/* Bottom Row: Identity + Short Desc (Left) & Social Logos (Right) */}
        <div className="relative z-10 mt-4 md:mt-auto flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="text-center md:text-left max-w-sm mx-auto md:mx-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none mb-2 uppercase">
              {data.about.name}
            </h1>
            <p className="text-sm sm:text-base font-mono text-zinc-300 leading-snug mb-2 md:border-l-2 md:border-red-600 md:pl-3">
              AI Engineering · Full Stack
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Building resilient backend systems, AI pipelines, and production web platforms.
            </p>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-2.5">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                title={link.name}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <link.icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
