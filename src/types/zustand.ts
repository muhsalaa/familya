import { StateCreator, StoreApi } from 'zustand';

/**
 * create type for slice
 * see slice patterns https://docs.pmnd.rs/zustand/guides/typescript#slices-pattern
 */
export type SliceType<T> = StateCreator<T, [], [], T>;

/**
 * General types for self made middleware
 * https://github.com/pmndrs/zustand/issues/75#issuecomment-554188107
 *
 * The generics <T> are the store type
 * StoreApi is basically the API types of the store, like set and get
 *   which is returned by the middleware
 */
export type Middleware = <T>(
  config: StateCreator<T>,
) => (
  set: StoreApi<T>['setState'],
  get: StoreApi<T>['getState'],
  api: StoreApi<T>,
) => T;
