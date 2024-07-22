import { useState } from 'react';

export const useImportSettingsLayout = () => {
  const [selectedTab, setSelectedTab] = useState(1);

  const onClickUploadSync = () => setSelectedTab(2);

  return {
    selectedTab,
    setSelectedTab,
    onClickUploadSync,
  };
};
