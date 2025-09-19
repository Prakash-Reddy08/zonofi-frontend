import { useCallback, useState } from 'react';

interface MenuState {
  openMenu: boolean;
  openWelcomeMenu: boolean;
  menuItems: any[];
  quickReply: string;
}

export const useMenuState = () => {
  const [menuState, setMenuState] = useState<MenuState>({
    openMenu: false,
    openWelcomeMenu: false,
    menuItems: [],
    quickReply: '',
  });

  const updateMenuState = useCallback((updates: Partial<typeof menuState>) => {
    setMenuState((prev) => ({ ...prev, ...updates }));
  }, []);

  const closeAllMenus = useCallback(() => {
    setMenuState((prev) => ({
      ...prev,
      openMenu: false,
      openWelcomeMenu: false,
      quickReply: '',
    }));
  }, []);

  return {
    ...menuState,
    updateMenuState,
    closeAllMenus,
  };
};
