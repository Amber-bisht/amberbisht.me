import Image from 'next/image';
import { ArrowUpRight, Github, Youtube } from 'lucide-react';
import { getTechIcon } from '../utils/techIcons';
import { Reveal } from './MotionPrimitives';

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

function ProjectActions({ project, align }: { project: ProjectItem; align: 'left' | 'right' }) {
  if (!project.live && !project.github && !project.youtube) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${project.title}`}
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
          aria-label={`Source code for ${project.title}`}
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
          aria-label={`Video demo of ${project.title}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-semibold transition-colors"
        >
          <Youtube size={13} aria-hidden="true" />
          <span>Video</span>
        </a>
      )}
    </div>
  );
}

function TechBadges({ technologies }: { technologies: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {(technologies || []).slice(0, 5).map((tech) => {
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
  );
}

function InterlockingPair({
  top,
  bottom,
  priorityTop = false,
}: {
  top: ProjectItem;
  bottom?: ProjectItem;
  priorityTop?: boolean;
}) {
  if (!bottom) {
    return (
      <div className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start">
        <div className="sm:w-[46%] shrink-0 overflow-hidden bg-neutral-950 border border-white/10">
          <Image
            src={top.image || 'https://placehold.co/800x500/1a1a1a/FFF?text=Project'}
            alt={top.title}
            width={800}
            height={500}
            sizes="(max-width: 640px) 100vw, 300px"
            className="w-full h-auto object-contain"
            priority={priorityTop}
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
              {top.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3">{top.description}</p>
            <TechBadges technologies={top.technologies} />
          </div>
          <ProjectActions project={top} align="right" />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[46%_54%] sm:grid-rows-[auto_1fr_auto] h-full">
      {/* Top-Left: Top Project Image */}
      <div className="sm:col-start-1 sm:row-start-1 p-5 sm:pr-4 sm:pb-4 border-b border-white/10 flex items-start">
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-950 border border-white/10 group/img">
          <Image
            src={top.image || 'https://placehold.co/800x500/1a1a1a/FFF?text=Project'}
            alt={top.title}
            fill
            sizes="(max-width: 640px) 100vw, 280px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-105"
            priority={priorityTop}
          />
        </div>
      </div>

      {/* Exact vertical step divider spanning Row 2 (overlap between Bottom-Left Text & Top-Right Text) */}
      <div
        aria-hidden="true"
        className="hidden sm:block sm:col-start-1 sm:row-start-2 border-r border-white/10 pointer-events-none"
      />

      {/* Top-Right (spans rows 1-2): Top Project Title, Desc, Tech, Actions */}
      <div className="sm:col-start-2 sm:row-start-1 sm:row-span-2 p-5 sm:pl-4 border-b border-white/10 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
            {top.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3">{top.description}</p>
          <TechBadges technologies={top.technologies} />
        </div>
        <ProjectActions project={top} align="right" />
      </div>

      {/* Bottom-Left (spans rows 2-3): Bottom Project Title, Desc, Tech, Actions */}
      <div className="sm:col-start-1 sm:row-start-2 sm:row-span-2 p-5 sm:pr-4 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
            {bottom.title}
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3">{bottom.description}</p>
          <TechBadges technologies={bottom.technologies} />
        </div>
        <ProjectActions project={bottom} align="left" />
      </div>

      {/* Bottom-Right (row 3): Bottom Project Image */}
      <div className="sm:col-start-2 sm:row-start-3 p-5 sm:pl-4 sm:pt-4 flex items-end">
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-neutral-950 border border-white/10 group/img">
          <Image
            src={bottom.image || 'https://placehold.co/800x500/1a1a1a/FFF?text=Project'}
            alt={bottom.title}
            fill
            sizes="(max-width: 640px) 100vw, 280px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProjectGrid({ projects }: { projects: ProjectItem[] }) {
  const blocks: { leftTop: ProjectItem; leftBottom?: ProjectItem; rightTop?: ProjectItem; rightBottom?: ProjectItem }[] = [];

  for (let i = 0; i < projects.length; i += 4) {
    blocks.push({
      leftTop: projects[i],
      rightTop: projects[i + 1],
      leftBottom: projects[i + 2],
      rightBottom: projects[i + 3],
    });
  }

  return (
    <div className="space-y-6">
      {blocks.map((block, bIdx) => (
        <Reveal
          key={block.leftTop.slug}
          delay={bIdx * 0.08}
          className="bg-neutral-900/40 border border-white/10 hover:border-white/20 rounded-3xl overflow-hidden transition-colors"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <InterlockingPair
              top={block.leftTop}
              bottom={block.leftBottom}
              priorityTop={bIdx === 0}
            />
            {block.rightTop && (
              <InterlockingPair
                top={block.rightTop}
                bottom={block.rightBottom}
                priorityTop={bIdx === 0}
              />
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
