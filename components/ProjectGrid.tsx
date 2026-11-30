import Image from 'next/image';
import { ArrowUpRight, Github, Youtube } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';

export interface ProjectItem {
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

export default function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {projects.map((project, index) => {
        const row = Math.floor(index / 2);
        const imageFirst = row % 2 === 0;

        return (
          <div
            key={project.slug}
            className={`group bg-neutral-900/50 border border-white/10 hover:border-white/20 rounded-3xl p-4 sm:p-5 flex flex-col ${
              imageFirst ? 'sm:flex-row' : 'sm:flex-row-reverse'
            } items-stretch gap-5 transition-colors`}
          >
            {/* Free-sized Image */}
            <div className="sm:w-[46%] shrink-0 rounded-2xl overflow-hidden bg-neutral-950 border border-white/10 flex items-center justify-center">
              <Image
                src={project.image || 'https://placehold.co/800x500/1a1a1a/FFF?text=Project'}
                alt={project.title}
                width={800}
                height={500}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 300px"
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                priority={index < 2}
              />
            </div>

            {/* Title, Desc, Tech & Links */}
            <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(project.technologies || []).slice(0, 4).map((tech) => {
                    const { icon: Icon, color } = getTechIcon(tech);
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[11px] text-zinc-300"
                      >
                        {Icon && <Icon style={{ color }} className="text-xs" aria-hidden="true" />}
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-neutral-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
                  >
                    <span>Live</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <Github size={13} aria-hidden="true" />
                    <span>Code</span>
                  </a>
                )}
                {project.youtube && (
                  <a
                    href={project.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-semibold transition-colors"
                  >
                    <Youtube size={13} aria-hidden="true" />
                    <span>Video</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
