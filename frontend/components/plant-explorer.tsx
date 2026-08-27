"use client";

import { useDeferredValue, useState, useTransition } from "react";
import clsx from "clsx";
import type { Plant } from "@/lib/data/plants";

type PlantExplorerProps = {
  plants: Plant[];
};

export function PlantExplorer({ plants }: PlantExplorerProps) {
  const [search, setSearch] = useState("");
  const [selectedSystem, setSelectedSystem] = useState("All");
  const [selectedUse, setSelectedUse] = useState("All");
  const [selectedPlantId, setSelectedPlantId] = useState(plants[0]?.id ?? "");
  const [isPending, startTransition] = useTransition();
  const deferredSearch = useDeferredValue(search);

  const systems = ["All", ...new Set(plants.flatMap((plant) => plant.systems))];
  const uses = ["All", ...new Set(plants.flatMap((plant) => plant.uses))];

  const filteredPlants = plants.filter((plant) => {
    const searchable = [
      plant.name,
      plant.botanicalName,
      plant.region,
      plant.habitat,
      plant.description,
      ...plant.commonNames,
      ...plant.systems,
      ...plant.uses
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(deferredSearch.toLowerCase())
      && (selectedSystem === "All" || plant.systems.includes(selectedSystem))
      && (selectedUse === "All" || plant.uses.includes(selectedUse));
  });

  const selectedPlant =
    filteredPlants.find((plant) => plant.id === selectedPlantId) ?? filteredPlants[0] ?? plants[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-6">
        <section className="rounded-[2rem] border border-forest-900/10 bg-white/75 p-5 shadow-glow md:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr_1fr]">
            <label className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-amberleaf">Search</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, use, habitat, or system"
                className="w-full rounded-2xl border border-forest-900/10 bg-white px-4 py-3 text-sm text-forest-900 shadow-sm"
              />
            </label>
            <label className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-amberleaf">System</span>
              <select
                value={selectedSystem}
                onChange={(event) => setSelectedSystem(event.target.value)}
                className="w-full rounded-2xl border border-forest-900/10 bg-white px-4 py-3 text-sm text-forest-900 shadow-sm"
              >
                {systems.map((system) => (
                  <option key={system}>{system}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-amberleaf">Use</span>
              <select
                value={selectedUse}
                onChange={(event) => setSelectedUse(event.target.value)}
                className="w-full rounded-2xl border border-forest-900/10 bg-white px-4 py-3 text-sm text-forest-900 shadow-sm"
              >
                {uses.map((use) => (
                  <option key={use}>{use}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-forest-700">
            <p>
              Showing <span className="font-semibold text-forest-900">{filteredPlants.length}</span> medicinal plants
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedSystem("All");
                setSelectedUse("All");
              }}
              className="rounded-full bg-forest-100 px-4 py-2 text-forest-900"
            >
              Reset Filters
            </button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {filteredPlants.map((plant) => (
            <button
              key={plant.id}
              type="button"
              onClick={() => {
                startTransition(() => setSelectedPlantId(plant.id));
              }}
              className={clsx(
                "rounded-[1.75rem] border p-5 text-left shadow-glow transition hover:-translate-y-1",
                selectedPlant?.id === plant.id
                  ? "border-forest-700 bg-forest-900 text-white"
                  : "border-forest-900/10 bg-white/80 text-forest-900"
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={clsx(
                      "text-xs uppercase tracking-[0.22em]",
                      selectedPlant?.id === plant.id ? "text-amber-200" : "text-amberleaf"
                    )}
                  >
                    {plant.primarySystem}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">{plant.name}</h3>
                  <p className={clsx("text-sm italic", selectedPlant?.id === plant.id ? "text-white/70" : "text-forest-700")}>
                    {plant.botanicalName}
                  </p>
                </div>
                <span
                  className={clsx(
                    "rounded-full px-3 py-1 text-xs",
                    selectedPlant?.id === plant.id ? "bg-white/10 text-white" : "bg-forest-100 text-forest-800"
                  )}
                >
                  {plant.region}
                </span>
              </div>
              <p className={clsx("mt-3 text-sm leading-6", selectedPlant?.id === plant.id ? "text-white/80" : "text-forest-700")}>
                {plant.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {plant.uses.map((use) => (
                  <span
                    key={use}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs",
                      selectedPlant?.id === plant.id ? "bg-white/10 text-white" : "bg-forest-100 text-forest-800"
                    )}
                  >
                    {use}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </section>
      </div>

      <aside className="rounded-[2rem] border border-forest-900/10 bg-white/80 p-6 shadow-glow">
        {selectedPlant ? (
          <div className="space-y-6">
            <div className="rounded-[1.75rem] bg-gradient-to-br from-forest-100 via-white to-[#ead8b2] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-amberleaf">Plant Spotlight</p>
              <h3 className="mt-3 font-serif text-4xl text-forest-900">{selectedPlant.name}</h3>
              <p className="mt-2 text-base italic text-forest-700">{selectedPlant.botanicalName}</p>
              <p className="mt-4 text-sm leading-7 text-forest-700">{selectedPlant.modelHint}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Habitat</p>
                <p className="mt-2 text-sm leading-6 text-forest-800">{selectedPlant.habitat}</p>
              </div>
              <div className="rounded-[1.5rem] bg-sand p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Region</p>
                <p className="mt-2 text-sm leading-6 text-forest-800">{selectedPlant.region}</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-forest-900/10 bg-white p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Cultivation</p>
              <p className="mt-3 text-sm leading-7 text-forest-700">{selectedPlant.cultivation}</p>
            </div>

            <div className="rounded-[1.5rem] border border-forest-900/10 bg-white p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Audio Guide Script</p>
              <p className="mt-3 text-sm leading-7 text-forest-700">{selectedPlant.audioSummary}</p>
            </div>

            <div className="rounded-[1.5rem] border border-forest-900/10 bg-white p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-amberleaf">Multimedia Lesson</p>
              <p className="mt-3 text-sm leading-7 text-forest-700">{selectedPlant.videoSummary}</p>
            </div>

            <div className="flex items-center gap-3 text-sm text-forest-700">
              <span className={clsx("rounded-full px-3 py-2", isPending ? "bg-amber-100 text-amber-900" : "bg-forest-100 text-forest-800")}>
                {isPending ? "Updating preview..." : "Live preview ready"}
              </span>
            </div>
          </div>
        ) : (
          <div className="rounded-[1.5rem] bg-sand p-5 text-sm text-forest-700">No plants match the current filters.</div>
        )}
      </aside>
    </div>
  );
}
