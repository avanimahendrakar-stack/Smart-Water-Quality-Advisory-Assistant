import type { Plant } from "@/lib/data/plants";

type PlantCardProps = {
  plant: Plant;
};

export function PlantCard({ plant }: PlantCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-forest-900/10 bg-white/80 p-5 shadow-glow">
      <p className="text-xs uppercase tracking-[0.22em] text-amberleaf">{plant.primarySystem}</p>
      <h3 className="mt-2 font-serif text-2xl text-forest-900">{plant.name}</h3>
      <p className="text-sm italic text-forest-700">{plant.botanicalName}</p>
      <p className="mt-3 text-sm leading-6 text-forest-700">{plant.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {plant.uses.map((use) => (
          <span key={use} className="rounded-full bg-forest-100 px-3 py-1 text-xs text-forest-800">
            {use}
          </span>
        ))}
      </div>
    </article>
  );
}
