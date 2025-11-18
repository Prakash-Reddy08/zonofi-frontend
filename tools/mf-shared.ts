import { SharedFunction } from '@nx/module-federation';

const EagerSingletonModules = ['react', 'react-dom', 'react-router-dom'];

const SharedZonofiPackages = [
  '@zonofi/common',
  '@zonofi/zo-components',
  '@zonofi/shared',
  '@zonofi/seller-utilities',
  '@zonofi/seller-rtk-store',
];

const ReduxToolkitModules = [
  '@reduxjs/toolkit',
  '@reduxjs/toolkit/query',
  '@reduxjs/toolkit/query/react',
];

const AllSharedModules = [
  ...EagerSingletonModules,
  ...SharedZonofiPackages,
  ...ReduxToolkitModules,
];

export const createMfShared = (isHost: boolean): SharedFunction => {
  return (libraryName, libraryConfig) => {
    const isSharedModule = AllSharedModules.includes(libraryName);

    if (!isSharedModule) {
      return {
        ...libraryConfig,
        singleton: false,
        eager: false,
      };
    }

    if (isHost) {
      return {
        ...libraryConfig,
        eager: true,
        singleton: true,
        strictVersion: true,
        requiredVersion: libraryConfig.requiredVersion || 'auto',
      };
    }

    return {
      ...libraryConfig,
      eager: false,
      singleton: true,
      strictVersion: false,
      import: false,
      requiredVersion: false,
      shareScope: 'default',
      version: false,
    };
  };
};
