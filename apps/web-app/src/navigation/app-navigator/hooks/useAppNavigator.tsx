import { useState } from 'react';

export interface AppNavigatorType {
  listView: boolean;
  handleView: () => void;
}

export const useAppNavigator = () => {
  const [listView, setListView] = useState(false);

  const handleView = () => {
    setListView((prev) => !prev);
  };

  return {
    listView,
    setListView,
    handleView,
  };
};
