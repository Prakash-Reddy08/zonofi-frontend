import { getConfigValue } from '@zonofi/common';
import {
  dispatch,
  getWorkspace,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useUpdateChatWidgetSettingsMutation,
} from '@zonofi/seller-rtk-store';
import isEqual from 'lodash/isEqual';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ColorResult } from 'react-color';

interface ChatWidgetSettings {
  branding: {
    primaryColor: string;
    homeScreenLogo?: string;
    launcherLogo?: string;
    headerBackground: string;
  };
  botName: {
    isCustom: boolean;
    name: string;
  };
  launcher: {
    position: string;
    sideSpacing: number;
    bottomSpacing: number;
  };
  launchMessage: {
    enabled: boolean;
    content: string;
  };
}

const chatWidgetSettingsInitialState: ChatWidgetSettings = {
  branding: {
    primaryColor: '#589981',
    headerBackground: '#F5F1EB',
  },
  launcher: {
    position: 'right',
    sideSpacing: 20,
    bottomSpacing: 20,
  },
  botName: {
    isCustom: false,
    name: 'ZoAI • AI Agent',
  },
  launchMessage: {
    enabled: false,
    content: '👋 Hi there! Welcome! How can we help you today?',
  },
};

export const useBotSettings = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspace = useAppSelector(getWorkspace);
  const settingsUrl = `${getConfigValue(
    'CLOUDFRONT_URL'
  )}${workspaceId}/chat-widget/settings.json`;
  const [chatWidgetSettings, setChatWidgetSettings] =
    useState<ChatWidgetSettings>(chatWidgetSettingsInitialState);
  const [settingsJson, setSettingsJson] = useState<ChatWidgetSettings | null>(
    null
  );
  const [copied, setCopied] = useState<boolean>(false);
  const [primaryColorPickerOpen, setPrimaryColorPickerOpen] =
    useState<boolean>(false);
  const [headerBackgroundPickerOpen, setHeaderBackgroundPickerOpen] =
    useState<boolean>(false);
  const [zoToastObj, setZoToastObj] = useState<{
    displayToast: boolean;
    toastMessage: string;
  }>({
    displayToast: false,
    toastMessage: '',
  });
  const headerBackgroundRef = useRef<HTMLDivElement | null>(null);
  const homeScreenLogoRef = useRef<HTMLInputElement | null>(null);
  const launcherLogoRef = useRef<HTMLInputElement | null>(null);
  const primaryColorRef = useRef<HTMLDivElement | null>(null);
  const [updateChatWidgetSettingsReq, updateChatWidgetSettingsRes] =
    useUpdateChatWidgetSettingsMutation();
  const chatWidgetDomain = getConfigValue('CHAT_WIDGET_URL');
  const qa_tail = getConfigValue('APP_ENV') === 'QA' ? '&env=qa' : '';
  const chatWidgetUrl = useMemo(() => {
    return `${chatWidgetDomain}/assets/launcher.js?workspaceId=${workspaceId}`;
  }, [chatWidgetDomain, workspaceId, qa_tail]);
  const widgetScript = useMemo(() => {
    return `<script id="zotok-chat-widget-launcher" src='${chatWidgetUrl}'></script>`;
  }, [chatWidgetUrl]);

  const colors = [
    '#FF4500',
    '#2196F3',
    '#00BFA5',
    '#3F51B5',
    '#E53935',
    '#7E57C2',
    '#37474F',
    '#1DAB62',
    '#9C27B0',
    '#EC407A',
  ];

  const positions = [
    { label: 'Right', value: 'right' },
    { label: 'Left', value: 'left' },
  ];

  const closeHeaderBackgroundPicker = () => {
    setHeaderBackgroundPickerOpen(false);
  };

  const closePrimaryColorPicker = () => {
    setPrimaryColorPickerOpen(false);
  };

  const copyTheScript = async () => {
    try {
      await navigator.clipboard.writeText(widgetScript);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Error copying text:', error);
      alert('Failed to copy link. Please try manually copying it.');
    }
  };

  const fetchSettings = useCallback(async () => {
    if (!workspaceId) return;
    try {
      const res = await fetch(settingsUrl);
      if (!res.ok) {
        throw new Error(`Failed to fetch settings: ${res.status}`);
      }
      const data = await res.json();
      setSettingsJson((prev) => ({ ...prev, ...data }));
      setChatWidgetSettings((prev) => ({ ...prev, ...data }));
    } catch (err) {
      console.error('Error fetching settings:', err);
    }
  }, [settingsUrl, workspaceId]);

  const deleteHomeScreenLogo = () => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        homeScreenLogo: undefined,
      },
    }));
  };

  const deleteLauncherLogo = () => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        launcherLogo: undefined,
      },
    }));
  };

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

  const isSettingsChanged = useMemo(() => {
    if (!settingsJson) return true;
    return !isEqual(chatWidgetSettings, settingsJson);
  }, [chatWidgetSettings, settingsJson]);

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
      body: {
        ...chatWidgetSettings,
        welcomeMessage: '',
      },
    });
  };

  const updateHeaderBackground = (color: ColorResult) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        headerBackground: color.hex,
      },
    }));
  };

  const updateHomeScreenLogo = (base64: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        homeScreenLogo: base64,
      },
    }));
  };

  const updateIsCustomBotName = () => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      botName: {
        ...prev?.botName,
        isCustom: !prev?.botName?.isCustom,
      },
    }));
  };

  const updateBotName = (name: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      botName: {
        ...prev?.botName,
        name: name,
      },
    }));
  };

  const updateLauncherBottomSpacing = (spacing: number) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev?.launcher,
        bottomSpacing: spacing,
      },
    }));
  };

  const updateLauncherLogo = (base64: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        launcherLogo: base64,
      },
    }));
  };

  const updateLancherPosition = (position: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev?.launcher,
        position: position,
      },
    }));
  };

  const updateLauncherSideSpacing = (spacing: number) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launcher: {
        ...prev?.launcher,
        sideSpacing: spacing,
      },
    }));
  };

  const updateLaunchMessageContent = (content: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launchMessage: {
        ...prev?.launchMessage,
        content: content,
      },
    }));
  };

  const updateLanuchMessageEnabled = () => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      launchMessage: {
        ...prev?.launchMessage,
        enabled: !prev?.launchMessage?.enabled,
      },
    }));
  };

  const updatePrimaryColor = (color: string) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        primaryColor: color,
      },
    }));
  };

  const updatePrimaryColorPalette = (color: ColorResult) => {
    setChatWidgetSettings((prev) => ({
      ...prev,
      branding: {
        ...prev?.branding,
        primaryColor: color.hex,
      },
    }));
  };

  useEffect(() => {
    if (!workspaceId) return;

    fetchSettings();
  }, [workspaceId, settingsUrl]);

  useEffect(() => {
    let timer;
    if (zoToastObj.displayToast) {
      timer = setTimeout(() => {
        setZoToastObj({ toastMessage: '', displayToast: false });
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [zoToastObj.displayToast]);

  useEffect(() => {
    if (updateChatWidgetSettingsRes?.isSuccess && settingsJson) {
      setSettingsJson(chatWidgetSettings);
      setZoToastObj({
        displayToast: true,
        toastMessage: 'Chat widget settings updated successfully.',
      });
    } else if (updateChatWidgetSettingsRes?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          type: MultiToastType.ERROR,
          title: 'Error',
          description:
            'Failed to update chat widget settings. Please try again.',
        })
      );
    }
  }, [updateChatWidgetSettingsRes]);

  return {
    chatWidgetSettings,
    closeHeaderBackgroundPicker,
    closePrimaryColorPicker,
    colors,
    companyName: workspace?.businessDetails?.companyName || '',
    copied,
    copyTheScript,
    deleteHomeScreenLogo,
    deleteLauncherLogo,
    handleHomeScreenLogoSelect,
    handleHomeScreenLogoUpload,
    handleLauncherLogoSelect,
    handleLauncherLogoUpload,
    headerBackgroundPickerOpen,
    headerBackgroundRef,
    homeScreenLogoRef,
    isSettingsChanged,
    isUpdatingSettings: updateChatWidgetSettingsRes?.isLoading,
    launcherLogoRef,
    onHeaderBackgroundPickerClick,
    onPrimaryColorPickerClick,
    positions,
    primaryColorPickerOpen,
    primaryColorRef,
    settingsJson,
    updateBotName,
    updateChatWidgetSettings,
    updateHeaderBackground,
    updateIsCustomBotName,
    updateLauncherBottomSpacing,
    updateLancherPosition,
    updateLauncherSideSpacing,
    updateLaunchMessageContent,
    updateLanuchMessageEnabled,
    updatePrimaryColor,
    updatePrimaryColorPalette,
    widgetScript,
    zoToastObj,
  };
};
