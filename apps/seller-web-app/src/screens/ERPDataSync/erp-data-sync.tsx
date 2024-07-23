import React from 'react';
import { ERPDataSyncList } from './views/erp-data-sync-list';
import { ERPDataSyncSetup } from './views/erp-data-sync-setup';
import { useERPDataSync } from './hooks/use-erp-data-sync';
import './erp-data-sync.scss';

export const ERPDataSync: React.FC = () => {
  const { showList, setShowList } = useERPDataSync();
  return showList ? (
    <ERPDataSyncList goToSetup={() => setShowList(false)} />
  ) : (
    <ERPDataSyncSetup goToList={() => setShowList(true)} />
  );
};
