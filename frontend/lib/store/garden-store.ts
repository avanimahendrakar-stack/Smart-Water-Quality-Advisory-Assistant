"use client";

import { create } from "zustand";

type GardenState = {
  selectedPlantId: string | null;
  bookmarks: string[];
  notes: Record<string, string>;
  setSelectedPlantId: (plantId: string | null) => void;
  toggleBookmark: (plantId: string) => void;
  saveNote: (plantId: string, note: string) => void;
};

export const useGardenStore = create<GardenState>((set) => ({
  selectedPlantId: null,
  bookmarks: [],
  notes: {},
  setSelectedPlantId: (selectedPlantId) => set({ selectedPlantId }),
  toggleBookmark: (plantId) =>
    set((state) => ({
      bookmarks: state.bookmarks.includes(plantId)
        ? state.bookmarks.filter((id) => id !== plantId)
        : [...state.bookmarks, plantId]
    })),
  saveNote: (plantId, note) =>
    set((state) => ({
      notes: {
        ...state.notes,
        [plantId]: note
      }
    }))
}));
