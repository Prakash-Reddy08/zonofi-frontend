import { SharedFunction } from '@nx/module-federation';

// Host-owned critical singletons
const CRITICAL_SINGLETONS = [
  'react',
  'react-dom',
  'react-router-dom',
  '@reduxjs/toolkit',
  'react-redux',
  'redux',
  '@mui/material',
];

// Packages never shared
const NEVER_SHARE = ['react-native', 'electron', '@nx/webpack', 'webpack'];

// Internal singleton libraries owned by the host
const INTERNAL_SINGLETON = [
  '@zonofi/chats-common',
  '@zonofi/common',
  '@zonofi/i18n',
  '@zonofi/seller-utilities',
  '@zonofi/seller-rtk-store',
  '@zonofi/seller-graph-ql-store',
  '@zonofi/shared',
  '@zonofi/zo-components',
];

// Common npm libs always shared
const ALWAYS_SHARED_NPM = [
  'lodash',
  'axios',
  'date-fns',
  'dayjs',
  'moment',
  'uuid',
  'i18next',
  'react-i18next',
];

// --- Detection Helpers ------------------------------------------------------

const isCritical = (name: string) =>
  CRITICAL_SINGLETONS.some((pkg) => name === pkg || name.startsWith(pkg + '/'));

const isInternal = (name: string) => name.startsWith('@zonofi/');

const isInternalSingleton = (name: string) =>
  INTERNAL_SINGLETON.some((pkg) => name === pkg || name.startsWith(pkg + '/'));

const isAlwaysShared = (name: string) =>
  ALWAYS_SHARED_NPM.includes(name) ||
  isCritical(name) ||
  isInternalSingleton(name);

const isCoreReact = (name: string) =>
  name === 'react' || name === 'react-dom' || name.startsWith('react-dom/');

// --- Main Shared Function ----------------------------------------------------

export const createMfShared = (isHost: boolean): SharedFunction => {
  return (name, config) => {
    if (NEVER_SHARE.includes(name)) return false;

    const mustShare = isAlwaysShared(name);
    const singleton = isCritical(name) || isInternalSingleton(name);
    const strictVersion = isCoreReact(name);

    if (isHost) {
      return {
        ...config,
        eager: true,
        singleton,
        strictVersion,
        requiredVersion: config.requiredVersion || false,
      };
    }

    return {
      ...config,
      eager: false,
      singleton,
      strictVersion: false,
      import: mustShare ? false : undefined,
      requiredVersion: false,
      shareScope: 'default',
    };
  };
};

export const mfSharedHost = createMfShared(true);
export const mfSharedRemote = createMfShared(false);

// --- Debug Helper ------------------------------------------------------------

export const debugSharedModules = () => {
  const scopes =
    // @ts-ignore
    typeof __webpack_share_scopes__ !== 'undefined'
      ? // @ts-ignore
        __webpack_share_scopes__.default
      : null;

  if (!scopes) {
    console.warn('⚠️ __webpack_share_scopes__ not available');
    return;
  }

  console.group('🔍 Module Federation Shared Modules');

  const entries = Object.keys(scopes);
  console.log(`Total shared: ${entries.length}`);

  const groups = {
    react: entries.filter((n) => n.startsWith('react')),
    redux: entries.filter((n) => n.includes('redux')),
    mui: entries.filter(
      (n) => n.startsWith('@mui') || n.startsWith('@emotion')
    ),
    zonofi: entries.filter((n) => n.startsWith('@zonofi')),
    other: entries.filter(
      (n) =>
        !n.startsWith('@mui') &&
        !n.startsWith('@emotion') &&
        !n.startsWith('react') &&
        !n.includes('redux') &&
        !n.startsWith('@zonofi')
    ),
  };

  console.log('React packages:', groups.react.length);
  console.log('Redux packages:', groups.redux.length);
  console.log('Material-UI packages:', groups.mui.length);
  console.log('@zonofi packages:', groups.zonofi.length);
  console.log('Other packages:', groups.other.length);

  const missingCritical = CRITICAL_SINGLETONS.filter((pkg) => !scopes[pkg]);
  if (missingCritical.length > 0) {
    console.error('❌ Missing critical packages:', missingCritical);
  } else {
    console.log('✅ All critical packages present');
  }

  if (scopes['react-native']) {
    console.error('❌ react-native should not be shared');
  }

  const singletonZonofi = INTERNAL_SINGLETON.filter((pkg) => scopes[pkg]);
  if (singletonZonofi.length > 0) {
    console.log('🔒 Singleton @zonofi packages:', singletonZonofi);
  }

  console.groupEnd();
};
