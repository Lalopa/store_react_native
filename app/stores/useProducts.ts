import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface IProductsStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearProducts: () => void;
}

export const useProductsStore = create<IProductsStore>((set) => ({
  products: [],
  loading: false,
  error: null,
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearProducts: () => set({ products: [], error: null }),
}));

export const usePersistProductsStore = create<IProductsStore>()(
  persist(
    (set) => ({
      products: [],
      loading: false,
      error: null,
      setProducts: (products) => set({ products }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      clearProducts: () => set({ products: [], error: null }),
    }),
    {
      name: 'products-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);