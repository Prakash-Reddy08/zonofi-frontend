import React from 'react';
import { ERPDataSyncList, ERPDataSyncSetup } from '@zonofi/seller-erp-stack';
import { useERPDataSync } from './hooks/use-erp-data-sync';
import './erp-data-sync.scss';

export const ERPDataSync: React.FC<{
  showSetup: boolean;
  setShowSetup: (v: boolean) => void;
}> = ({ showSetup, setShowSetup }) => {
  // const { showSetup, setShowSetup } = useERPDataSync();
  return showSetup ? (
    <ERPDataSyncSetup goToList={() => setShowSetup(false)} />
  ) : (
    <ERPDataSyncList goToSetup={() => setShowSetup(true)} />
  );
};
