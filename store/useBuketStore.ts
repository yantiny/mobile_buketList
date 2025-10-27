import { create } from "zustand";

export interface Buket {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  purchased: boolean;
}

interface BuketState {
  buketList: Buket[];
  addBuket: (buket: Buket) => void;
  getBuketById: (id: number) => Buket | undefined;
  togglePurchased: (id: number) => void;
}

export const useBuketStore = create<BuketState>((set, get) => ({
  buketList: [],

  addBuket: (buket) =>
    set((state) => ({
      buketList: [...state.buketList, buket],
    })),

  getBuketById: (id) => get().buketList.find((item) => item.id === id),

  togglePurchased: (id) =>
    set((state) => ({
      buketList: state.buketList.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      ),
    })),
}));
