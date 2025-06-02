import { SliceType } from '@/types/zustand';

type State = {
  isNotFound: boolean;
  isLoadingUser: boolean;
};

type Actions = {
  setIsNotFound: (isNotFound: boolean) => void;
  setIsLoadingUser: (isLoadingUser: boolean) => void;
};

export type UISlice = State & Actions;

export const createUISlice: SliceType<UISlice> = (set) => ({
  isNotFound: false,
  isLoadingUser: true,
  setIsNotFound: (isNotFound: boolean) => set({ isNotFound }),
  setIsLoadingUser: (isLoadingUser: boolean) => set({ isLoadingUser }),
});
