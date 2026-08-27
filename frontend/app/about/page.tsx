import { SiteHeader } from "@/components/site-header";
import { ProjectFooter } from "@/components/project-footer";

const systems = [
  {
    key: "A",
    name: "Ayurveda",
    description: "Holistic healing tradition centered on balance, herbs, diet, and lifestyle."
  },
  {
    key: "Y & N",
    name: "Yoga & Naturopathy",
    description: "Natural healing through movement, detoxification, and preventive living."
  },
  {
    key: "U",
    name: "Unani",
    description: "Temperament-based healing system with strong compound herbal traditions."
  },
  {
    key: "S",
    name: "Siddha",
    description: "South Indian traditional system using plants, minerals, and lifestyle alignment."
  },
  {
    key: "H",
    name: "Homeopathy",
    description: "Similarity-based remedy system emphasizing individualized care."
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <SiteHeader />
      <section className="mx-auto mt-8 max-w-7xl">
        <div className="rounded-[2rem] border border-forest-900/10 bg-white/70 p-8 shadow-glow">
          <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Project Background</p>
          <h2 className="mt-3 font-serif text-5xl text-forest-900">Traditional systems and academic context behind the project.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-forest-700">
            This page explains the AYUSH knowledge base as well as the motivation, methodology, and implementation approach of the college project.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {systems.map((system) => (
            <article key={system.name} className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
              <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">{system.key}</p>
              <h3 className="mt-2 font-serif text-3xl text-forest-900">{system.name}</h3>
              <p className="mt-3 text-sm leading-7 text-forest-700">{system.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
            <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Methodology</p>
            <h3 className="mt-2 font-serif text-3xl text-forest-900">How the system is designed</h3>
            <div className="mt-4 grid gap-3 text-sm leading-7 text-forest-700">
              <p>1. Collect and organize medicinal plant data based on AYUSH systems.</p>
              <p>2. Build a responsive user interface for browsing and learning.</p>
              <p>3. Integrate interactive visualization for better user engagement.</p>
              <p>4. Structure the system for search, multimedia, and future database integration.</p>
            </div>
          </article>
          <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
            <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Project Scope</p>
            <h3 className="mt-2 font-serif text-3xl text-forest-900">What the current prototype demonstrates</h3>
            <div className="mt-4 grid gap-3 text-sm leading-7 text-forest-700">
              <p>1. Multi-page navigation for structured presentation.</p>
              <p>2. Interactive plant explorer and spotlight panel.</p>
              <p>3. Guided tour concept for themed medicinal learning.</p>
              <p>4. Ready-to-extend architecture for backend, storage, and admin features.</p>
            </div>
          </article>
        </div>
      </section>
      <ProjectFooter />
    </main>
  );
}
