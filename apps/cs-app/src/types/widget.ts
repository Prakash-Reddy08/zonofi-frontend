import React from 'react';

// Simplified workspace type for widget configuration
interface WorkspaceConfig {
  id: string;
  spaceName: string;
  userId: string;
  profilePic?: string;
  timeZone?: string;
  defaultCurrencyCode?: string;
  isoLanguageCode?: string;
  isoCountryCode?: string;
  role?: string;
  isBuyer?: boolean | null;
  isSeller?: boolean | null;
  code?: string;
  [key: string]: unknown; // Allow additional properties
}

// Shared widget configuration interface
export interface WidgetConfig {
  // Container and positioning
  containerId?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  theme?: 'light' | 'dark';
  zIndex?: number;

  // Authentication and workspace
  authToken?: string;
  refreshToken?: string;
  workspaceData?: WorkspaceConfig;

  // PubNub configuration
  pubnubConfig?: {
    publishKey: string;
    subscribeKey: string;
    secretKey?: string;
  };

  // UI customization
  buttonText?: string;
  buttonStyle?: React.CSSProperties;
  popupPlacement?: 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
}
