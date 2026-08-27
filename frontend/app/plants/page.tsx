import { SiteHeader } from "@/components/site-header";
import { PlantExplorer } from "@/components/plant-explorer";
import { ProjectFooter } from "@/components/project-footer";
import { plants } from "@/lib/data/plants";

export default function PlantsPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <SiteHeader />
      <section className="mx-auto mt-8 max-w-7xl">
        <div className="rounded-[2rem] border border-forest-900/10 bg-white/70 p-8 shadow-glow">
          <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Plant Explorer</p>
          <h2 className="mt-3 font-serif text-5xl text-forest-900">Interactive medicinal plant explorer module.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-forest-700">
            This module demonstrates how users can search the collection, filter by healing theme or AYUSH system, and study each plant in a structured format.
          </p>
        </div>
        <div className="mt-8">
          <PlantExplorer plants={plants} />
        </div>
      </section>
      <ProjectFooter />
    </main>
  );
}
