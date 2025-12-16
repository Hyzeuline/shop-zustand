import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

import {
  createProductSlice,
  type TTProductSlice,
} from "./Product/ProductSlice";
import { createThemeSlice, type TThemeSlice } from "./Theme/ThemeSlice";

export type TStore = TTProductSlice & TThemeSlice;

export const useStore = create<TStore>()(
  devtools(
    immer((...a) => ({
      ...createProductSlice(...a),
      ...createThemeSlice(...a),
    }))
  )
);
