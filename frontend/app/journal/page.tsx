import { SiteHeader } from "@/components/site-header";
import { ProjectFooter } from "@/components/project-footer";

export default function JournalPage() {
  return (
    <main className="min-h-screen px-4 py-6">
      <SiteHeader />
      <section className="mx-auto mt-8 max-w-7xl rounded-[2rem] border border-forest-900/10 bg-white/70 p-8 shadow-glow">
        <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Study Journal</p>
        <h2 className="mt-3 font-serif text-5xl text-forest-900">Bookmarks, notes, and learner progress.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-forest-700">
          This page represents the learner-support module of the project, designed for bookmarks, study notes, and future progress tracking.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="rounded-[1.75rem] bg-white/80 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Bookmarks</p>
            <h3 className="mt-2 font-serif text-3xl text-forest-900">Quick revisit list</h3>
            <p className="mt-3 text-sm leading-6 text-forest-700">Keep favourite medicinal plants pinned for repeated study.</p>
          </article>
          <article className="rounded-[1.75rem] bg-white/80 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Notes</p>
            <h3 className="mt-2 font-serif text-3xl text-forest-900">Personal annotations</h3>
            <p className="mt-3 text-sm leading-6 text-forest-700">Capture uses, cautions, cultivation tips, and learning insights.</p>
          </article>
          <article className="rounded-[1.75rem] bg-gradient-to-br from-forest-900 to-forest-700 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-200">Progress</p>
            <h3 className="mt-2 font-serif text-3xl">Tour completion and memory aid</h3>
            <p className="mt-3 text-sm leading-6 text-white/80">The UI is ready for future analytics and learner milestones.</p>
          </article>
        </div>
      </section>
      <ProjectFooter />
    </main>
  );
}
