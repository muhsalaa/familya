import { SliceType } from '@/types/zustand';

type State = {
  isNotFound: boolean;
};

type Actions = {
  setIsNotFound: (isNotFound: boolean) => void;
};

export type UISlice = State & Actions;

export const createUISlice: SliceType<UISlice> = (set) => ({
  isNotFound: false,
  setIsNotFound: (isNotFound: boolean) => set({ isNotFound }),
});
