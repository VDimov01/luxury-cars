import { create } from 'zustand';

interface VehicleState {
  brandFilter: string;
  setBrandFilter: (brand: string) => void;
  visibleCount: number;
  loadMore: () => void;
  resetVisibleCount: () => void;
}

export const useVehicleStore = create<VehicleState>((set) => ({
  brandFilter: 'All',
  setBrandFilter: (brand) => set({ brandFilter: brand, visibleCount: 6 }), // Reset pagination on filter change
  visibleCount: 6,
  loadMore: () => set((state) => ({ visibleCount: state.visibleCount + 6 })),
  resetVisibleCount: () => set({ visibleCount: 6 })
}));
