import {
  getWorkspaceId,
  useAppSelector,
  useUpdateChatWidgetSettingsMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef, useState } from 'react';
import { ColorResult } from 'react-color';

interface ChatWidgetSettings {
  branding: {
    primaryColor: string;
    homeScreenLogo: string;
    launcherLogo: string;
    headerBackground: string;
  };
  welcomeMessage: string;
  launcher: {
    position: string;
    sideSpacing: number;
    bottomSpacing: number;
  };
}

const chatWidgetSettingsInitialState: ChatWidgetSettings = {
  branding: {
    primaryColor: '#589981',
    homeScreenLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    launcherLogo:
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    headerBackground: '#F5F1EB',
  },
  welcomeMessage: 'Hi, How can I help you today?',
  launcher: {
    position: 'right',
    sideSpacing: 20,
    bottomSpacing: 20,
  },
};

export const useBotSettings = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [chatWidgetSettings, setChatWidgetSettings] =
    useState<ChatWidgetSettings>(chatWidgetSettingsInitialState);
  const [primaryColorPickerOpen, setPrimaryColorPickerOpen] =
    useState<boolean>(false);
  const [headerBackgroundPickerOpen, setHeaderBackgroundPickerOpen] =
    useState<boolean>(false);
  const headerBackgroundRef = useRef<HTMLDivElement | null>(null);
  const homeScreenLogoRef = useRef<HTMLInputElement | null>(null);
  const launcherLogoRef = useRef<HTMLInputElement | null>(null);
  const primaryColorRef = useRef<HTMLDivElement | null>(null);
  const [updateChatWidgetSettingsReq, updateChatWidgetSettingsRes] =
    useUpdateChatWidgetSettingsMutation();

  const positions = [
    { label: 'Right', value: 'right' },
    { label: 'Left', value: 'left' },
  ];

  const handleHomeScreenLogoUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      updateHomeScreenLogo(reader.result as string);
    };
  };

  const handleHomeScreenLogoSelect = () => {
    homeScreenLogoRef.current?.click();
  };

  const handleLauncherLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      updateLauncherLogo(reader.result as string);
    };
  };

  const handleLauncherLogoSelect = () => {
    launcherLogoRef.current?.click();
  };

  const closeHeaderBackgroundPicker = () => {
    setHeaderBackgroundPickerOpen(false);
  };

  const closePrimaryColorPicker = () => {
    setPrimaryColorPickerOpen(false);
  };

  const onHeaderBackgroundPickerClick = () => {
    setHeaderBackgroundPickerOpen((prev) => !prev);
  };

  const onPrimaryColorPickerClick = () => {
    setPrimaryColorPickerOpen((prev) => !prev);
  };

  const updateChatWidgetSettings = () => {
    updateChatWidgetSettingsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: chatWidgetSettings,
    });
  };

  const updateHeaderBackground = (color: ColorResult) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev.branding,
        headerBackground: color.hex,
      },
    }));
  };

  const updateHomeScreenLogo = (base64: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev.branding,
        homeScreenLogo: base64,
      },
    }));
  };

  const updateLauncherBottomSpacing = (spacing: number) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev.launcher,
        bottomSpacing: spacing,
      },
    }));
  };

  const updateLauncherLogo = (base64: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev.branding,
        launcherLogo: base64,
      },
    }));
  };

  const updateLancherPosition = (position: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev.launcher,
        position: position,
      },
    }));
  };

  const updateLauncherSideSpacing = (spacing: number) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev.launcher,
        sideSpacing: spacing,
      },
    }));
  };

  const updatePrimaryColor = (color: ColorResult) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev.branding,
        primaryColor: color.hex,
      },
    }));
  };

  const updateWelcomeMessage = (welcomeMessage: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      welcomeMessage: welcomeMessage,
    }));
  };

  useEffect(() => {
    console.log('test: chatWidgetSettings: ', chatWidgetSettings);
  }, [chatWidgetSettings]);

  return {
    chatWidgetSettings,
    closeHeaderBackgroundPicker,
    closePrimaryColorPicker,
    handleHomeScreenLogoSelect,
    handleHomeScreenLogoUpload,
    handleLauncherLogoSelect,
    handleLauncherLogoUpload,
    headerBackgroundPickerOpen,
    headerBackgroundRef,
    homeScreenLogoRef,
    launcherLogoRef,
    onHeaderBackgroundPickerClick,
    onPrimaryColorPickerClick,
    positions,
    primaryColorPickerOpen,
    primaryColorRef,
    updateChatWidgetSettings,
    updateHeaderBackground,
    updateLauncherBottomSpacing,
    updateLancherPosition,
    updateLauncherSideSpacing,
    updatePrimaryColor,
    updateWelcomeMessage,
  };
};
