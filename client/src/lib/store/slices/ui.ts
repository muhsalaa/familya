import { SliceType } from '@/types/zustand';

type State = {
  isNotFound: boolean;
  isNoFamily: boolean;
  isLoadingUser: boolean;
};

type Actions = {
  setIsNotFound: (isNotFound: boolean) => void;
  setIsNoFamily: (isNoFamily: boolean) => void;
  setIsLoadingUser: (isLoadingUser: boolean) => void;
};

export type UISlice = State & Actions;

export const createUISlice: SliceType<UISlice> = (set) => ({
  isNotFound: false,
  isNoFamily: false,
  isLoadingUser: true,
  setIsNotFound: (isNotFound: boolean) => set({ isNotFound }),
  setIsNoFamily: (isNoFamily: boolean) => set({ isNoFamily }),
  setIsLoadingUser: (isLoadingUser: boolean) => set({ isLoadingUser }),
});
