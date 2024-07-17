import { useState } from 'react';

export const useImportSettingsLayout = () => {
  const [selectedTab, setSelectedTab] = useState(1);

  const onClickUploadSync = () => {};

  return {
    selectedTab,
    setSelectedTab,
    onClickUploadSync,
  };
};
