import { create } from "zustand";

const useSelector = create((set) => ({
    selector: false,
    setSelector: (value) => set({ selector: value }),
    backrestColor: "#E0E0E0",
    setBackrestColor: (color) => set({ backrestColor: color }),
    legColor: "#8B4513",
    setLegColor: (color) => set({ legColor: color }),
    currentLocation: "studio",
    setCurrentLocation: (location) => set({ currentLocation: location }),
}));

export default useSelector;