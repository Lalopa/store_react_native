import { Product } from "../stores/useProducts";
import { axiosClient } from "./axiosClient";

const BASE_URL = 'https://dummyjson.com';

const getAllProducts = async (): Promise<{ products: Product[] }> => {
  const response = await axiosClient.get<{ products: Product[] }>(`${BASE_URL}/products/category/smartphones`);
  return response;
};

const getProductById = async (id: number): Promise<Product> => {
  const response = await axiosClient.get<Product>(`${BASE_URL}/products/${id}`);
  return response;
};

const searchProducts = async (query: string): Promise<{ products: Product[] }> => {
  const response = await axiosClient.get<{ products: Product[] }>(`${BASE_URL}/products/search?q=${query}`);
  return response;
};

export default {
  getAllProducts,
  getProductById,
  searchProducts,
};