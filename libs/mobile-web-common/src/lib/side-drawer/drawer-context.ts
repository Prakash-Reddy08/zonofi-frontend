import React from 'react';

interface DrawerContextValue {
  closeDrawer: () => void;
  currentPath: string;
}

export const DrawerContext = React.createContext<DrawerContextValue | null>(
  null
);

export const useDrawerContext = () => {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) {
    throw new Error(
      'SideDrawer components must be used inside SideDrawer.Root'
    );
  }
  return ctx;
};
