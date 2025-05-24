import { create } from 'zustand';

import { logger } from './middleware/logger';
import { createUISlice, UISlice } from './slices/ui';

type BoundType = UISlice;

export const useStore = create<BoundType>(
  logger((...args) => ({
    ...createUISlice(...args),
  })),
);
