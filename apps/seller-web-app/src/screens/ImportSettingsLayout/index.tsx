import React, { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync';
import { ERPDataSyncPreview } from '../ERPDataSyncPreview';
import './index.scss';

export const ImportSettingsLayout: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState(2);

  const onClickUploadSync = () => {};

  if (selectedTab === 2) {
    return <ERPDataSyncPreview onBack={() => setSelectedTab(1)} />;
  }

  return (
    <div className="import-setting">
      <div
        className="import-setting-tabs"
        style={{ ...theme.fontConfig.semiBold }}
      >
        <div
          className={`import-setting-tab ${selectedTab === 0 && ' active-tab'}`}
          onClick={() => setSelectedTab(0)}
        >
          Import Source
        </div>
        <div
          className={`import-setting-tab ${selectedTab === 1 && ' active-tab'}`}
          onClick={() => setSelectedTab(1)}
        >
          ERP Data Sync
        </div>
      </div>
      {selectedTab === 0 ? (
        <BulkImports />
      ) : (
        <ERPDataSync onClickUploadSync={onClickUploadSync} />
      )}
    </div>
  );
};
