import Layout from '../components/Layout';
import ProjectGrid from '../components/ProjectGrid';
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

        <ProjectGrid projects={freelanceProjects} />
      </section>
    </Layout>
  );
};

export default Freelance;
