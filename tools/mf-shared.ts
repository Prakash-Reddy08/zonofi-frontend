import { SharedFunction } from '@nx/module-federation';

const ZonofiSharedLibs = [
  '@zonofi/common',
  '@zonofi/zo-components',
  '@zonofi/shared',
  '@zonofi/seller-utilities',
  '@zonofi/seller-rtk-store',
];

export const mfShared: SharedFunction = (libraryName, libraryConfig) => {
  if (ZonofiSharedLibs.includes(libraryName))
    return { ...libraryConfig, eager: false, singleton: false };
  return { ...libraryConfig, singleton: false };
};
