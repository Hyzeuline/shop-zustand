import type { StateCreator } from "zustand";
import type { TTProduct } from "../../types";

import axios from "axios";
import type { TStore } from "../store";

export type TTProductSlice = {
  products: TTProduct[];
  addProduct: (id: number) => void;
  removeProduct: (id: number) => void;
  isLoading: boolean;
  error: null | string;
  fetch_products: () => Promise<void>;
};

export const createProductSlice: StateCreator<
  TStore,
  [["zustand/immer", never], never],
  [],
  TTProductSlice
> = set => ({
  products: [],
  addProduct: id => {
    set(state => {
      const product = state.products.find(p => p.id === id);
      if (product) {
        product.quantity += 1;
      }
    });
  },
  removeProduct: id => {
    set(state => {
      const product = state.products.find(p => p.id === id);
      if (product) {
        if (product.quantity > 0) {
          product.quantity -= 1;
        }
      }
    });
  },
  isLoading: true,
  error: null,
  fetch_products: async () => {
    try {
      const { data } = await axios.get<{ products: TTProduct[] }>(
        "https://dummyjson.com/products"
      );
      set(
        state => {
          state.isLoading = false;
          state.products = data.products.map(product => ({
            ...product,
            quantity: 0,
          }));
        },
        false,
        "fetch_products/fullfield"
      );
    } catch (error) {
      set(
        state => {
          state.isLoading = false;
          if (error instanceof Error) {
            state.error = error.message;
          } else {
            state.error = "Une erreur est survenue";
          }
        },
        false,
        "fetch_products/rejected"
      );
    }
  },
});
