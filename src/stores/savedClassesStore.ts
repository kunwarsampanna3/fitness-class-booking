import { create } from "zustand";

interface SavedClassesState {
  savedIds: string[];
  toggleSaved: (classId: string) => void;
}

export const useSavedClassesStore = create<SavedClassesState>((set) => ({
  savedIds: [],
  toggleSaved: (classId) =>
    set((state) => ({
      savedIds: state.savedIds.includes(classId)
        ? state.savedIds.filter((id) => id !== classId)
        : [...state.savedIds, classId],
    })),
}));
