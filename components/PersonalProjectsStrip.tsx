import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Github, Youtube } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';

interface ProjectItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  technologies: string[];
  image?: string;
  github?: string;
  live?: string;
  youtube?: string;
}

export default function PersonalProjectsStrip({
  projects,
  fullOnHover = false,
}: {
  projects: ProjectItem[];
  fullOnHover?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(fullOnHover ? null : 0);

  return (
    <div className="w-full">
      {/* Desktop: Diagonal Split Expanding Strip */}
      <div
        onMouseLeave={() => {
          if (fullOnHover) setActiveIndex(null);
        }}
        className="hidden md:flex h-[440px] w-full rounded-3xl border border-white/10 bg-neutral-950 overflow-hidden shadow-2xl"
      >
        {projects.map((project, index) => {
          const isActive = activeIndex === index;
          const isAnyActive = activeIndex !== null;
          const isFirst = index === 0;
          const isLast = index === projects.length - 1;

          // Match diagonal cut geometry from sketch
          const clipPath =
            fullOnHover && isActive
              ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
              : isFirst
                ? 'polygon(0 0, 100% 0, calc(100% - 28px) 100%, 0 100%)'
                : isLast
                  ? 'polygon(28px 0, 100% 0, 100% 100%, 0 100%)'
                  : 'polygon(28px 0, 100% 0, calc(100% - 28px) 100%, 0 100%)';

          const flexGrow = fullOnHover
            ? isAnyActive
              ? isActive
                ? 100
                : 0.0001
              : 1
            : isActive
              ? 3.2
              : 1;

          const showDetails = fullOnHover ? isActive || !isAnyActive : isActive;

          return (
            <div
              key={project.slug}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
              style={{
                flexGrow,
                flexBasis: 0,
                clipPath,
              }}
              className={`relative h-full min-w-0 overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer outline-none ${
                !isFirst && !(fullOnHover && isActive) ? '-ml-[27px]' : ''
              }`}
            >
              {/* Background Screenshot */}
              <Image
                src={project.image || 'https://placehold.co/800x600/1a1a1a/FFF?text=Project'}
                alt={project.title}
                fill
                sizes="(max-width: 1280px) 50vw, 600px"
                className={`object-cover object-top transition-all duration-500 ${
                  isActive || (fullOnHover && !isAnyActive)
                    ? 'scale-105 brightness-95'
                    : 'scale-100 brightness-50'
                }`}
                priority={index < 2}
              />

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive || (fullOnHover && !isAnyActive)
                    ? 'bg-gradient-to-t from-black via-black/65 to-black/25'
                    : 'bg-gradient-to-t from-black/95 via-black/75 to-black/55'
                }`}
              />

              {/* Diagonal Edge Highlight */}
              {!isFirst && !(fullOnHover && isActive) && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[30px] bg-gradient-to-r from-white/15 to-transparent opacity-60"
                />
              )}

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-7 pl-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-zinc-400">
                    0{index + 1}
                  </span>

                  {showDetails && (
                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white text-white hover:text-neutral-950 flex items-center justify-center transition-colors"
                        >
                          <Github size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.youtube && (
                        <a
                          href={project.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Video`}
                          className="w-8 h-8 rounded-lg bg-red-600/80 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
                        >
                          <Youtube size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-neutral-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
                        >
                          <span>Live</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <h3
                    className={`font-bold text-white tracking-tight transition-all duration-300 ${
                      showDetails ? 'text-2xl mb-2' : 'text-base line-clamp-2'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      showDetails ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0'
                    }`}
                  >
                    <p className="text-sm text-zinc-300 leading-relaxed line-clamp-2 mb-4 max-w-md">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(project.technologies || []).slice(0, 4).map((tech) => {
                        const { icon: Icon, color } = getTechIcon(tech);
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-[11px] text-zinc-200"
                          >
                            {Icon && <Icon style={{ color }} className="text-xs" aria-hidden="true" />}
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: Clean Stacked Cards */}
      <div className="grid grid-cols-1 gap-5 md:hidden">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className="relative rounded-2xl border border-white/10 bg-neutral-900/60 overflow-hidden"
          >
            <div className="relative h-44 w-full">
              <Image
                src={project.image || 'https://placehold.co/600x400/1a1a1a/FFF?text=Project'}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-black/40 to-transparent" />
              <span className="absolute top-3 left-3 text-xs font-mono text-zinc-300 bg-black/60 px-2 py-0.5 rounded">
                0{index + 1}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-bold text-white mb-1.5">{project.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 mb-4">
                {project.description}
              </p>
              <div className="flex items-center gap-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-neutral-950 text-xs font-semibold"
                  >
                    Live <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-semibold"
                  >
                    <Github size={13} aria-hidden="true" /> Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
