// global.d.ts
import type { FirebaseApp } from 'firebase/app';
import { Messaging } from 'firebase/messaging';
export {};

declare global {
  // Extend the globalThis type
  var sellerHubFirebaseApp: FirebaseApp | undefined;
  var sellerHubFirebaseMessaging: Messaging;
}
