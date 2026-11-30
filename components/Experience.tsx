import { getTechIcon } from '../utils/techIcons';
import { Calendar, ExternalLink } from 'lucide-react';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  duration: string;
  starttime: string;
  endtime: string;
  description?: string;
  link?: string;
  ctaText?: string;
  'tech used'?: string[];
}

const Experience = ({ experiences }: { experiences: ExperienceItem[] }) => {
  // Match exact sketch order:
  // Row 1: work 2 latest (8 cols) | college MCA (4 cols)
  // Row 2: college BCA (4 cols)   | work 1 old (8 cols)
  const workLatest = experiences.find((e) => e.id === 2) || experiences[1];
  const mca = experiences.find((e) => e.id === 4) || experiences[0];
  const bca = experiences.find((e) => e.id === 3) || experiences[3];
  const workOld = experiences.find((e) => e.id === 1) || experiences[2];

  const cells = [
    { item: workLatest, span: 'md:col-span-8' },
    { item: mca, span: 'md:col-span-4' },
    { item: bca, span: 'md:col-span-4' },
    { item: workOld, span: 'md:col-span-8' },
  ].filter((c) => Boolean(c.item));

  return (
    <div className="bg-neutral-900/30 border border-white/10 rounded-3xl p-3 md:p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
        {cells.map(({ item: exp, span }) => {
          const isOngoing = exp.duration === 'Ongoing' || exp.endtime === 'Present';
          const techList = exp['tech used'] || [];

          return (
            <div
              key={exp.id}
              className={`${span} bg-neutral-900/70 border border-white/10 hover:border-white/20 rounded-2xl p-5 md:p-6 flex flex-col justify-between relative overflow-hidden transition-colors`}
            >
              {isOngoing && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-makima-red/10 blur-[65px]"
                />
              )}

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div>
                    <div className="flex items-center gap-2">
                      {isOngoing && (
                        <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)] shrink-0" />
                      )}
                      <h3 className="text-base md:text-lg font-bold text-white leading-snug">
                        {exp.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400 font-medium mt-0.5">{exp.company}</p>
                  </div>

                  <div className="text-right text-xs font-mono shrink-0">
                    <span className={`block ${isOngoing ? 'text-white' : 'text-zinc-300'}`}>
                      {exp.starttime} – {exp.endtime}
                    </span>
                    <span className="text-zinc-500">{exp.duration}</span>
                  </div>
                </div>

                {exp.description && (
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>

              {(techList.length > 0 || exp.link) && (
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 mt-2">
                  {techList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {techList.map((tech) => {
                        const { icon: Icon, color } = getTechIcon(tech);
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 rounded-lg border border-white/5 text-[11px] text-zinc-300"
                          >
                            {Icon && <Icon style={{ color }} className="text-xs" aria-hidden="true" />}
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white text-neutral-950 hover:bg-zinc-200 font-semibold text-xs rounded-lg transition-colors"
                    >
                      <Calendar size={13} aria-hidden="true" />
                      <span>{exp.ctaText || 'Book Free Consultation'}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
