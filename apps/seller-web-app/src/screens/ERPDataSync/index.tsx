import React, { useState } from 'react';
import { ERPDataSyncList } from './views/ERPDataSyncList';
import { ERPDataSyncSetup } from './views/ERPDataSyncSetup';
import './index.scss';

interface ERPDataSyncProps {
  onClickUploadSync: () => any;
}

export const ERPDataSync: React.FC<ERPDataSyncProps> = ({
  onClickUploadSync,
}) => {
  const [showList, setShowList] = useState(true);
  return showList ? (
    <ERPDataSyncList />
  ) : (
    <ERPDataSyncSetup onClickUploadSync={onClickUploadSync} />
  );
};
