import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("library-theme") || "corporate",
  setTheme: (theme) => {
    localStorage.setItem("library-theme", theme);
    set({ theme });
  },
}));
