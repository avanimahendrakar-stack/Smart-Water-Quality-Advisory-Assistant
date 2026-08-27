import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { PlantCanvas } from "@/components/plant-canvas";
import { ProjectFooter } from "@/components/project-footer";
import { plants } from "@/lib/data/plants";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <SiteHeader />
      <section className="mx-auto mt-8 grid max-w-7xl gap-8 rounded-[2.25rem] border border-forest-900/10 bg-white/65 p-6 shadow-glow md:p-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">College Project | AYUSH Knowledge Platform</p>
            <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-tight text-forest-900 md:text-7xl">
              Vana Jyoti: a virtual herbal garden for interactive medicinal plant education.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-forest-700">
              This project is developed to digitally showcase medicinal plants used in AYUSH systems
              through an informative, user-friendly, and visually engaging web interface. It is intended
              as an academic project that combines traditional herbal knowledge with modern web technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/plants" className="rounded-full bg-forest-700 px-6 py-3 text-white shadow-lg shadow-forest-700/20">
                Explore Plants
              </Link>
              <Link href="/tours" className="rounded-full bg-forest-100 px-6 py-3 text-forest-900">
                Guided Tours
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.75rem] bg-white/80 p-5">
              <p className="text-3xl font-semibold text-forest-900">{plants.length}</p>
              <p className="mt-1 text-sm text-forest-700">Medicinal plants in the starter library</p>
            </div>
            <div className="rounded-[1.75rem] bg-white/80 p-5">
              <p className="text-3xl font-semibold text-forest-900">5</p>
              <p className="mt-1 text-sm text-forest-700">AYUSH knowledge systems represented</p>
            </div>
            <div className="rounded-[1.75rem] bg-white/80 p-5">
              <p className="text-3xl font-semibold text-forest-900">Live</p>
              <p className="mt-1 text-sm text-forest-700">Interactive UI foundation for judges and users</p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <PlantCanvas />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-forest-900/10 bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Project Module</p>
              <h3 className="mt-2 font-serif text-2xl text-forest-900">Interactive learning interface</h3>
              <p className="mt-3 text-sm leading-6 text-forest-700">
                The 3D viewer and visual cards make medicinal plant learning more engaging for students and evaluators.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-forest-900/10 bg-gradient-to-br from-forest-900 to-forest-700 p-5 text-white">
              <p className="text-xs uppercase tracking-[0.22em] text-amber-200">Academic Value</p>
              <h3 className="mt-2 font-serif text-2xl">Ready for demo and report presentation</h3>
              <p className="mt-3 text-sm leading-6 text-white/80">
                The architecture supports future extension with APIs, database integration, multimedia, and AI assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-7xl grid gap-5 lg:grid-cols-3">
        <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Problem Statement</p>
          <h3 className="mt-2 font-serif text-3xl text-forest-900">Physical herbal gardens are not accessible to everyone</h3>
          <p className="mt-3 text-sm leading-7 text-forest-700">
            Students, practitioners, and the general public often cannot visit medicinal plant gardens in person. This reduces awareness and access to traditional AYUSH plant knowledge.
          </p>
        </article>
        <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Objective</p>
          <h3 className="mt-2 font-serif text-3xl text-forest-900">Create an accessible and educational virtual platform</h3>
          <p className="mt-3 text-sm leading-7 text-forest-700">
            The goal is to provide plant information, multimedia, interactive exploration, and themed learning journeys in a single digital interface.
          </p>
        </article>
        <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Expected Outcome</p>
          <h3 className="mt-2 font-serif text-3xl text-forest-900">A user-friendly virtual herbal garden website</h3>
          <p className="mt-3 text-sm leading-7 text-forest-700">
            The finished system helps users explore medicinal plants, understand their significance, and learn through an immersive digital experience.
          </p>
        </article>
      </section>

      <section className="mx-auto mt-8 grid max-w-7xl gap-5 lg:grid-cols-2">
        <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Major Modules</p>
          <h3 className="mt-2 font-serif text-3xl text-forest-900">What this project includes</h3>
          <div className="mt-4 grid gap-3 text-sm leading-7 text-forest-700">
            <p>1. Interactive home page with project overview and 3D-inspired visualization.</p>
            <p>2. Plant explorer with search, filters, and detailed medicinal plant information.</p>
            <p>3. Guided virtual tours based on immunity, digestion, and skin care themes.</p>
            <p>4. Journal/dashboard area for bookmarks, notes, and future learner tracking.</p>
          </div>
        </article>
        <article className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
          <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Technology Used</p>
          <h3 className="mt-2 font-serif text-3xl text-forest-900">Modern stack with academic relevance</h3>
          <div className="mt-4 grid gap-3 text-sm leading-7 text-forest-700">
            <p>1. Next.js and React for frontend development.</p>
            <p>2. Tailwind CSS for responsive and clean interface design.</p>
            <p>3. React Three Fiber for interactive 3D visualization.</p>
            <p>4. Express and MongoDB-ready backend for future data-driven expansion.</p>
          </div>
        </article>
      </section>

      <ProjectFooter />
    </main>
  );
}
