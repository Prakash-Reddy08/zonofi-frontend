import React from 'react';
import { Workspace } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface otherDetails {
  timeZone: string;
  currency: string;
}

export interface Effects {
  showCurrency?: boolean;
  showTimeZone?: boolean;
  showHierarchy?: boolean;
  showRoutesHierarchy?: boolean;
}

export interface TimeZoneAndHierarchyDetailsProps {
  workspaceData: Workspace;
  setHierarchy_: React.Dispatch<
    React.SetStateAction<{
      communicationHierarchy: string;
      routeHierarchy: string;
    }>
  >;
  details: otherDetails;
  setDetails: React.Dispatch<React.SetStateAction<otherDetails>>;
  setEffects: React.Dispatch<React.SetStateAction<Effects>>;
  setShowState: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  screenWidth: number;
}
