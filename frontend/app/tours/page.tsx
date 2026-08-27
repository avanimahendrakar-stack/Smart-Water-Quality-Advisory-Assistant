import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ProjectFooter } from "@/components/project-footer";
import { tours } from "@/lib/data/plants";

export default function ToursPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <SiteHeader />
      <section className="mx-auto mt-8 max-w-7xl">
        <div className="rounded-[2rem] border border-forest-900/10 bg-white/70 p-8 shadow-glow">
          <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Virtual Tour Module</p>
          <h2 className="mt-3 font-serif text-5xl text-forest-900">Theme-based journeys through herbal knowledge.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-forest-700">
            This module groups medicinal plants into topic-based tours so users can understand plant usage in a guided and meaningful sequence.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {tours.map((tour) => (
            <article key={tour.id} className="rounded-[1.9rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
              <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">Guided Theme</p>
              <h3 className="mt-2 font-serif text-3xl text-forest-900">{tour.title}</h3>
              <p className="mt-3 text-sm leading-7 text-forest-700">{tour.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {tour.plantIds.map((plantId) => (
                  <span key={plantId} className="rounded-full bg-forest-100 px-3 py-1 text-xs text-forest-800">
                    {plantId}
                  </span>
                ))}
              </div>
              <Link href="/plants" className="mt-6 inline-flex rounded-full bg-forest-700 px-5 py-3 text-white">
                Open Tour Plants
              </Link>
            </article>
          ))}
        </div>
      </section>
      <ProjectFooter />
    </main>
  );
}
