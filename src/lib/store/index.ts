import { create } from 'zustand';

import { createUISlice, UISlice } from '@/lib/store/slices/ui';
import { createUserSlice, UserSlice } from '@/lib/store/slices/user';

import { logger } from './middleware/logger';

type BoundType = UISlice & UserSlice;

export const useStore = create<BoundType>(
  logger((...args) => ({
    ...createUISlice(...args),
    ...createUserSlice(...args),
  })),
);
