import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Section from '../components/Section';
import data from '../data/data.json';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Reveal } from '../components/MotionPrimitives';

// ── Premium section heading ──────────────────────────────────────────────────
function SectionHeading({ num, title, sub }: { num: string; title: string; sub?: string }) {
    return (
        <Reveal className="mb-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-none">
                {title}
            </h2>
            {sub && (
                <p className="mt-3 text-white/60 text-sm md:text-base max-w-xl">{sub}</p>
            )}
        </Reveal>
    );
}

const ProjectGrid = dynamic(() => import('../components/ProjectGrid'));
const Experience = dynamic(() => import('../components/Experience'));
const TechStack = dynamic(() => import('../components/TechStack'));
const Contact = dynamic(() => import('../components/Contact'));

export const getStaticProps = async () => {
    try {
        const githubUsername = data.contact.github.replace('https://github.com/', '');
        const statsRes = await fetch(`https://api.github.com/users/${githubUsername}`);
        const statsData = await statsRes.json();

        const calendarRes = await fetch(`https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`);
        const calendarData = await calendarRes.json();

        return {
            props: {
                githubStats: {
                    repos: statsData.public_repos || data.about.fallbackRepos,
                    followers: statsData.followers || data.about.fallbackFollowers,
                    topLang: data.about.topLang,
                    calendarData: calendarData.contributions || []
                }
            },
            revalidate: 3600
        };
    } catch (e) {
        return {
            props: {
                githubStats: {
                    repos: data.about.fallbackRepos,
                    followers: data.about.fallbackFollowers,
                    topLang: data.about.topLang,
                    calendarData: []
                }
            },
            revalidate: 3600
        };
    }
}

export default function Home({ githubStats }: { githubStats: any }) {
    const hiddenSlugs = new Set((data as any).settings?.hiddenSlugs ?? []);
    const projects = (data.projects || [])
        .map((p: any) => ({
            ...p,
            tag: p.tag || "Personal Project"
        }))
        .filter(p => !hiddenSlugs.has(p.slug));

    return (
        <Layout>
            <Hero data={data} />

            <div id="about" />

            <section id="experience" className="relative py-10 px-6 md:px-12 max-w-7xl mx-auto">
                <SectionHeading num="01" title={data.sections.experience.title} sub={data.sections.experience.subtitle} />
                <Experience experiences={data.experience} />
            </section>

            <Section id="techstack" className="py-10">
                <SectionHeading num="02" title={data.sections.techStack.title} sub={data.sections.techStack.subtitle} />
                <TechStack data={data.techStack} />
            </Section>

            <Section id="projects" className="py-10">
                <SectionHeading num="03" title={data.sections.projects.title} sub={data.sections.projects.subtitle} />
                <ProjectGrid projects={projects} />

                {/* Freelance Projects Button */}
                <div className="flex justify-center mt-12">
                    <Link
                        href="/freelance"
                        aria-label="Freelance Projects"
                        className="px-8 py-3 bg-neutral-900/50 hover:bg-neutral-800 text-white font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 group border border-white/10 hover:border-white/20 shadow-lg"
                    >
                        View Freelance Projects
                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                    </Link>
                </div>
            </Section>

            <section id="contact" className="relative py-10 px-6 md:px-12 max-w-7xl mx-auto">
                <SectionHeading num="04" title={data.sections.contact.title} sub={data.sections.contact.subtitle} />
                <Contact data={data} githubStats={githubStats} />
            </section>
        </Layout>
    );
}
