import { create } from 'zustand';

interface IProductsStore {
    products: any[];
    setProducts: (products: any[]) => void;
}

export const useProductsStore = create<IProductsStore>((set) => ({
    products: [],
    setProducts: (products) => set({ products }),
}));