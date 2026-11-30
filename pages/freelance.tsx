import Image from 'next/image';
import { ArrowUpRight, Github, Youtube } from 'lucide-react';
import Layout from '../components/Layout';
import { getTechIcon } from '../utils/techIcons';
import data from '../data/data.json';

const Freelance = () => {
  const freelanceProjects = data.freelance || [];

  return (
    <Layout title="Freelance Projects | Amber Bisht">
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-none mb-3">
            Freelance Projects
          </h1>
          <p className="text-white/60 text-sm md:text-base max-w-xl">
            Client platforms and production systems shipped end-to-end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freelanceProjects.map((project: any, index: number) => (
            <div
              key={project.slug || index}
              className="group bg-neutral-900/50 border border-white/10 hover:border-white/20 overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative w-full aspect-[16/10] bg-neutral-950 border-b border-white/10 overflow-hidden">
                <Image
                  src={project.image || 'https://placehold.co/800x500/1a1a1a/FFF?text=Project'}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  priority={index < 3}
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2">
                    {project.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(project.technologies || []).slice(0, 5).map((tech: string) => {
                      const { icon: Icon, color } = getTechIcon(tech);
                      return (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/5 text-[11px] text-zinc-300"
                        >
                          {Icon && <Icon style={{ color }} className="text-xs" aria-hidden="true" />}
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {(project.live || project.github || project.youtube) && (
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-neutral-950 hover:bg-zinc-200 text-xs font-semibold transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-red-600/80 hover:bg-red-600 text-white text-xs font-semibold transition-colors"
                      >
                        <Youtube size={13} aria-hidden="true" />
                        <span>Video</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Freelance;
