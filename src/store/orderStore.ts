import { create } from "zustand";

interface OrderState {
  vehicleId: number | null;
  payment: string | null;
  delivery: string | null;
  setOrder: (order: Partial<OrderState>) => void;
  reset: () => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  vehicleId: null,
  payment: null,
  delivery: null,
  setOrder: (order) => set((state) => ({ ...state, ...order })),
  reset: () => set({ vehicleId: null, payment: null, delivery: null }),
}));
