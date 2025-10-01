import { SharedFunction } from '@nx/module-federation';

const EagerSingleton = ['react', 'react-dom'];
const NotEagerSingleton = ['react-router-dom'];
const NotEagerNotSingleton = [
  '@zonofi/common',
  '@zonofi/zo-components',
  '@zonofi/shared',
  '@zonofi/seller-utilities',
  '@zonofi/seller-rtk-store',
];

export const mfShared: SharedFunction = (libraryName, libraryConfig) => {
  return libraryConfig;
  // if (EagerSingleton.includes(libraryName)) {
  //   return { ...libraryConfig, eager: true, singleton: true };
  // }
  // if (NotEagerSingleton.includes(libraryName)) {
  //   return { ...libraryConfig, eager: false, singleton: true };
  // }
  // if (NotEagerNotSingleton.includes(libraryName))
  //   return { ...libraryConfig, eager: false, singleton: false };
  // return { ...libraryConfig, singleton: false };
};
