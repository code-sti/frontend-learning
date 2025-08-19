import { create } from "zustand";
import { Vehicle } from "@/types";

interface CompareState {
  selected: Vehicle[];
  addVehicle: (vehicle: Vehicle) => void;
  removeVehicle: (id: number) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareState>((set) => ({
  selected: [],
  addVehicle: (vehicle) =>
    set((state) => {
      if (state.selected.find((v) => v.id === vehicle.id)) return state; // already added
      if (state.selected.length >= 3) return state; // limit 3 cars
      return { selected: [...state.selected, vehicle] };
    }),
  removeVehicle: (id) =>
    set((state) => ({
      selected: state.selected.filter((v) => v.id !== id),
    })),
  clear: () => set({ selected: [] }),
}));
