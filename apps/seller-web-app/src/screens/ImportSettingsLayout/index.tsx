import React, { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import { ERPDataSyncPreview } from '../ERPDataSyncPreview/erp-data-sync-preview';
import { useImportSettingsLayout } from './use-import-settings-layout';
import './index.scss';

export const ImportSettingsLayout: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const { selectedTab, setSelectedTab, onClickUploadSync } =
    useImportSettingsLayout();

  if (selectedTab === 2) {
    return <ERPDataSyncPreview onBack={() => setSelectedTab(1)} />;
  }

  return (
    <div className="import-setting">
      <div
        className="import-setting-tabs"
        style={{ ...theme.fontConfig.semiBold }}
      >
        <span
          className={`import-setting-tab ${selectedTab === 0 && ' active-tab'}`}
          onClick={() => setSelectedTab(0)}
        >
          Import Source
        </span>
        <span
          className={`import-setting-tab ${selectedTab === 1 && ' active-tab'}`}
          onClick={() => setSelectedTab(1)}
        >
          ERP Data Sync
        </span>
      </div>
      {selectedTab === 0 ? (
        <BulkImports />
      ) : (
        <ERPDataSync onClickUploadSync={onClickUploadSync} />
      )}
    </div>
  );
};
