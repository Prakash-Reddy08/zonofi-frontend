// global.d.ts
import type { FirebaseApp } from 'firebase/app';
export {};

declare global {
  // Extend the globalThis type
  var sellerHubFirebaseApp: FirebaseApp | undefined;
}
