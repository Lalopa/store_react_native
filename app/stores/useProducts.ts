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
  favorites: number[]; // Array de IDs de productos favoritos
  loading: boolean;
  error: string | null;
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearProducts: () => void;
  toggleFavorite: (productId: number) => void;
  isFavorite: (productId: number) => boolean;
  getFavoriteProducts: () => Product[];
}

export const useProductsStore = create<IProductsStore>((set, get) => ({
  products: [],
  favorites: [],
  loading: false,
  error: null,
  setProducts: (products) => set({ products }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  clearProducts: () => set({ products: [], error: null }),
  toggleFavorite: (productId) => set((state) => ({
    favorites: state.favorites.includes(productId)
      ? state.favorites.filter(id => id !== productId)
      : [...state.favorites, productId]
  })),
  isFavorite: (productId) => get().favorites.includes(productId),
  getFavoriteProducts: () => {
    const { products, favorites } = get();
    return products.filter(product => favorites.includes(product.id));
  },
}));

export const usePersistProductsStore = create<IProductsStore>()(
  persist(
    (set, get) => ({
      products: [],
      favorites: [],
      loading: false,
      error: null,
      setProducts: (products) => set({ products }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      clearProducts: () => set({ products: [], error: null }),
      toggleFavorite: (productId) => set((state) => ({
        favorites: state.favorites.includes(productId)
          ? state.favorites.filter(id => id !== productId)
          : [...state.favorites, productId]
      })),
      isFavorite: (productId) => get().favorites.includes(productId),
      getFavoriteProducts: () => {
        const { products, favorites } = get();
        return products.filter(product => favorites.includes(product.id));
      },
    }),
    {
      name: 'products-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);