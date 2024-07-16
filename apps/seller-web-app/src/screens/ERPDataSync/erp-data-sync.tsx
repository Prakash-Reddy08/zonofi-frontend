import React, { useState } from 'react';
import { ERPDataSyncList } from './views/erp-data-sync-list';
import { ERPDataSyncSetup } from './views/erp-data-sync-setup';
import './erp-data-sync.scss';

interface ERPDataSyncProps {
  onClickUploadSync: () => any;
}

export const ERPDataSync: React.FC<ERPDataSyncProps> = ({
  onClickUploadSync,
}) => {
  const [showList, setShowList] = useState(false);
  return showList ? (
    <ERPDataSyncList goToSetup={() => setShowList(false)} />
  ) : (
    <ERPDataSyncSetup onClickUploadSync={onClickUploadSync} />
  );
};
