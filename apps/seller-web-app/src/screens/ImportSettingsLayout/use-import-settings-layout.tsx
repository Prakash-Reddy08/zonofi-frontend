import { useState } from 'react';

export const useImportSettingsLayout = () => {
  const [selectedTab, setSelectedTab] = useState(2);

  const onClickUploadSync = () => setSelectedTab(2);

  return {
    selectedTab,
    setSelectedTab,
    onClickUploadSync,
  };
};
