import { create } from "zustand";

interface NoticeState {
  message: string;
  showNotice: (message: string) => void;
  clearNotice: () => void;
}

export const useNoticeStore = create<NoticeState>((set) => ({
  message: "",
  showNotice: (message) => set({ message }),
  clearNotice: () => set({ message: "" }),
}));
