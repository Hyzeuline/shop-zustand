import type { StateCreator } from "zustand";
import type { TTheme } from "../../types";
import type { TStore } from "../store";

export type TThemeSlice = {
  theme: TTheme;
  switch_theme: () => void;
};

export const createThemeSlice: StateCreator<
  TStore,
  [["zustand/immer", never], never],
  [],
  TThemeSlice
> = set => {
  return {
    theme: "white",
    switch_theme: () => {
      set(state => {
        state.theme = state.theme === "white" ? "black" : "white";
      });
    },
  };
};
