import { getTechIcon } from '../utils/techIcons';
import { Calendar, ExternalLink } from 'lucide-react';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  logo?: string;
  duration: string;
  starttime: string;
  endtime: string;
  description?: string;
  link?: string;
  ctaText?: string;
  'tech used'?: string[];
}

const Experience = ({ experiences }: { experiences: ExperienceItem[] }) => {
  return (
    <div className="relative pl-6 md:pl-8 border-l border-white/10 space-y-6">
      {experiences.map((exp) => {
        const isOngoing = exp.duration === 'Ongoing' || exp.endtime === 'Present';
        const techList = exp['tech used'] || [];

        return (
          <div key={exp.id} className="relative group">
            {/* Timeline dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] md:-left-[37px] top-6 w-2.5 h-2.5 rounded-full border-2 border-neutral-950 transition-colors ${
                isOngoing
                  ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.45)]'
                  : 'bg-zinc-600 group-hover:bg-white'
              }`}
            />

            <div className="bg-neutral-900/50 border border-white/10 hover:border-white/15 rounded-2xl p-5 md:p-6 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                    {exp.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-medium">{exp.company}</p>
                </div>

                <div className="flex sm:flex-col sm:items-end items-center gap-2 sm:gap-0.5 text-xs font-mono text-zinc-400 shrink-0">
                  <span className={isOngoing ? 'text-white' : 'text-zinc-300'}>
                    {exp.starttime} – {exp.endtime}
                  </span>
                  <span className="text-zinc-500">{exp.duration}</span>
                </div>
              </div>

              {exp.description && (
                <p className="text-sm text-zinc-300 leading-relaxed mb-4 max-w-3xl">
                  {exp.description}
                </p>
              )}

              {(techList.length > 0 || exp.link) && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {techList.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techList.map((tech) => {
                        const { icon: Icon, color } = getTechIcon(tech);
                        return (
                          <div
                            key={tech}
                            className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 rounded-lg border border-white/5 text-xs text-zinc-300"
                          >
                            {Icon && <Icon style={{ color }} className="text-xs" aria-hidden="true" />}
                            <span>{tech}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white text-neutral-950 hover:bg-zinc-200 font-medium text-xs rounded-lg transition-colors"
                    >
                      <Calendar size={13} aria-hidden="true" />
                      <span>{exp.ctaText || 'Book Free Consultation'}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Experience;
