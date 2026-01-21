import { arrayMove } from '@dnd-kit/sortable';
import {
  BotSettingsOptionInfo,
  ComparisonOperators,
  DefaultBotOperatorEnum,
  DefaultBotSettingsOptionInfo,
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetConnectedUsersDataApiQuery,
  useLazyListMessageBotsQuery,
  useUpdateMessageBotSettingMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export const useMessageBotWelcomeSetting = () => {
  const [params] = useSearchParams();
  const botId = params.get('id');
  const isPlatForm = params.get('isPlatFormBot');
  const intent = params.get('intent');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [agentSettings, setAgentSettings] = useState(false);
  const variableOptions = useMemo(
    () => [
      {
        name: 'customer_contact_name',
        value: 'customer_contact_name',
      },
      { name: 'customer_firm_name', value: 'customer_firm_name' },
      { name: 'seller_firm_name', value: 'seller_firm_name' },
    ],
    []
  );
  const languageOptions = useMemo(
    () => [
      { label: 'English', value: 'en' },
      { label: 'Hindi', value: 'hi' },
    ],
    []
  );
  const intentOptions = useMemo(
    () => [
      {
        label: 'welcome',
        value: 'welcome',
      },
      {
        label: 'order',
        value: 'order',
      },
      {
        label: 'campaign',
        value: 'campaign',
      },
      {
        label: 'signup',
        value: 'signup',
      },
      {
        label: 'unknown',
        value: 'unknown',
      },
      {
        label: 'no intent',
        value: 'no intent',
      },
    ],
    []
  );
  const [openOptionsPopUp, setOpenOptionsPopUp] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<
    | keyof BotSettingsOptionInfo['title']
    | keyof BotSettingsOptionInfo['description']
  >('en');
  const [settingsOptions, setSettingsOptions] = useState<
    DefaultBotSettingsOptionInfo[]
  >([]);
  const [enableSettings, setEnableSettings] = useState(false);
  const [logicalOperator, setLogicalOperator] =
    useState<DefaultBotOperatorEnum | null>(DefaultBotOperatorEnum.AND);
  const [botDetails, setBotDetails] = useState<{
    name: string;
    message: {
      en: string;
      hi: string;
    };
  }>({
    name: '',
    message: {
      en: '',
      hi: '',
    },
  });

  const [selectedIntent, setSelectIntent] = useState<string>(
    intent || 'no intent'
  );
  const [botCode, setBotCode] = useState<string>('');

  const [selectedOptions, setSelectedOptions] = useState<
    BotSettingsOptionInfo[]
  >([]);
  const options = [
    {
      id: 'view_catalogue',
      title: {
        en: 'View catalogue',
        hi: 'कैटलॉग देखें',
      },
      description: {
        en: 'Our latest product catalogue & offers',
        hi: 'हमारा नवीनतम उत्पाद कैटलॉग और ऑफ़र',
      },
    },
    {
      id: 'get_quote',
      title: {
        en: 'Get instant quote',
        hi: 'तुरंत कोट प्राप्त करें',
      },
      description: {
        en: 'Get quotation for your requirements',
        hi: 'अपनी आवश्यकताओं के लिए कोटेशन प्राप्त करें',
      },
    },
    {
      id: 'view_outstanding',
      title: {
        en: 'View outstanding',
        hi: 'बकाया राशि देखें',
      },
      description: {
        en: 'The outstanding amount as per our records',
        hi: 'हमारे रिकॉर्ड के अनुसार बकाया राशि',
      },
    },
    {
      id: 'latest_invoice',
      title: {
        en: 'Get latest invoice',
        hi: 'नवीनतम चालान प्राप्त करें',
      },
      description: {
        en: 'View your most recent invoice',
        hi: 'अपना नवीनतम चालान देखें',
      },
    },
    {
      id: 'latest_campaign',
      title: {
        en: 'Latest campaign',
        hi: 'नवीनतम अभियान',
      },
      description: {
        en: 'Use this option to view latest campaign',
        hi: 'नवीनतम अभियान देखने के लिए इस विकल्प का उपयोग करें',
      },
    },
    {
      id: 'repeat_order',
      title: {
        en: 'Repeat my last order',
        hi: 'दोबारा आदेश करें',
      },
      description: {
        en: 'Reorder last order or get order history',
        hi: 'पिछला ऑर्डर फिर से ऑर्डर करें या ऑर्डर इतिहास देखें',
      },
    },
    {
      id: 'raise_query',
      title: {
        en: 'Raise a query',
        hi: 'एक प्रश्न पूछें',
      },
      description: {
        en: "Submit a query and we'll get back to you",
        hi: 'प्रश्न पूछें और हम आपको उत्तर देंगे',
      },
    },
    {
      id: 'ledger_balance',
      title: {
        en: 'Get ledger balance',
        hi: 'लेजर बैलेंस प्राप्त करें',
      },
      description: {
        en: 'Use this option to get the ledger statement',
        hi: 'लेजर विवरण प्राप्त करने के लिए इस विकल्प का उपयोग करें',
      },
    },
    {
      id: 'switch_language',
      title: {
        en: 'Switch Language',
        hi: 'स्विच लैंग्वेज',
      },
      description: {
        en: "Choose how you'd like me to talk",
        hi: 'चुनें कि आप मुझसे किस भाषा में बात करना चाहेंगे।',
      },
    },
    {
      id: 'download_catalog',
      title: {
        en: 'Download Catalog',
        hi: 'कैटलॉग डाउनलोड करें',
      },
      description: {
        en: 'Download the pdf containing all products',
        hi: 'सभी उत्पादों की जानकारी वाला पीडीएफ डाउनलोड करें।',
      },
    },
  ];

  const remainingListOfOptions: BotSettingsOptionInfo[] = useMemo(() => {
    const idsToRemove = selectedOptions?.map(
      (item) => item?.title[selectedLanguage]
    );
    return options?.filter(
      (i) => !idsToRemove?.includes(i?.title[selectedLanguage])
    );
  }, [selectedOptions]);
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [fetchBotDetailsAPI, fetchBotDetailsAPIResponse] =
    useLazyListMessageBotsQuery();
  const [updateBotDetailsAPI, updateBotDetailsAPIResponse] =
    useUpdateMessageBotSettingMutation();

  const configId = useMemo(() => {
    return (
      getConnectedUsersDataResponse?.data?.find((item) => item?.isDefault)
        ?.id || ''
    );
  }, [getConnectedUsersDataResponse]);
  const onDeleteOption = (id: string) => {
    console.log('onDelete');
    let temp = [...selectedOptions];
    temp = temp?.filter((i) => {
      return i?.id !== id;
    });
    console.log('temp: ', temp);
    setSelectedOptions(temp);
  };

  const updateValue = (key: string, value: string) => {
    setBotDetails((prev) => {
      if (key === 'message') {
        return {
          ...prev,
          message: { ...prev.message, [selectedLanguage]: value },
        };
      }
      return { ...prev, [key]: value };
    });
  };

  const onSaveChanges = () => {
    updateBotDetailsAPI({
      id: botId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        settings: {
          whatsApp: {
            ...(fetchBotDetailsAPIResponse?.data?.data?.[0]?.settings
              ?.whatsApp ?? {}),
            isEnabled: enableSettings,
            startCondition: {
              ...(fetchBotDetailsAPIResponse?.data?.data?.[0]?.settings
                ?.whatsApp?.startCondition ?? {}),
              logicalOperator,
              comparisons: settingsOptions,
            },
          },
        },
        intent:
          selectedIntent && selectedIntent !== 'no intent'
            ? selectedIntent
            : null,
        additionalSettings: [
          {
            ...fetchBotDetailsAPIResponse?.data?.data?.[0]
              ?.additionalSettings?.[0],
            type: 'welcome',
            waConfigId: configId,
            settings: {
              ...fetchBotDetailsAPIResponse?.data?.data?.[0]
                ?.additionalSettings?.[0]?.settings,
              welcomeMessage: {
                en: botDetails?.message?.en,
                hi: botDetails?.message?.hi,
              },
              menuOptions: [...selectedOptions],
              agentSettings: {
                enableB2COrderAgent: agentSettings,
              },
            },
          },
        ],
      },
    });
  };

  const onAddItemToList = (item: BotSettingsOptionInfo) => {
    const newId = `${item.title.en.replace(/\s+/g, '_')}_${
      selectedOptions.length
    }`;
    const updatedItem = { ...item, id: newId };
    const temp = [...selectedOptions, updatedItem];
    setSelectedOptions(temp);
    setOpenOptionsPopUp(!openOptionsPopUp);
  };

  const updateSelectedOptions = (oldId: string, newId: string) => {
    console.log(oldId, newId, 'return the oldId new Id');
    const temp = [...selectedOptions];
    const oldIndex = temp?.findIndex((item) => item?.id === oldId);

    const newData = options?.find((item) => item?.id === newId);
    console.log(newData, 'return the newData');
    temp[oldIndex] = newData;
    if (newData) {
      setSelectedOptions(temp);
    }
  };
  useEffect(() => {
    fetchBotDetailsAPI({
      sellerWorkspaceId: workspaceId,
      id: botId || 'welcome',
      includeAdditionalSettings: true,
      isPlatForm: isPlatForm === 'true' ? true : false,
    });
  }, [botId]);

  useEffect(() => {
    getConnectedUsersData({
      sellerWorkspaceId: workspaceId,
    });
  }, []);
  useEffect(() => {
    if (fetchBotDetailsAPIResponse?.isSuccess) {
      setSelectedOptions(
        fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
          ?.settings?.menuOptions ?? []
      );
      const settingOptions =
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings.whatsApp
          ?.startCondition?.comparisons || [];
      setSettingsOptions(settingOptions);
      setEnableSettings(
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings.whatsApp
          ?.isEnabled || false
      );
      setBotCode(fetchBotDetailsAPIResponse.data?.data?.[0]?.code);
      setLogicalOperator(
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings?.whatsApp
          ?.startCondition?.logicalOperator || DefaultBotOperatorEnum.AND
      );

      setAgentSettings(
        fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
          ?.settings?.agentSettings?.enableB2COrderAgent ?? false
      );

      setBotDetails({
        name: fetchBotDetailsAPIResponse?.data?.data?.[0]?.name,
        message: {
          en:
            fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
              ?.settings?.welcomeMessage?.en || '',
          hi:
            fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
              ?.settings?.welcomeMessage?.hi || '',
        },
      });
    }
  }, [fetchBotDetailsAPIResponse]);

  useEffect(() => {
    if (updateBotDetailsAPIResponse?.isSuccess) {
      //   triggerToast({
      //     title: 'Updated Successfully',
      //     body: 'Bot settings are updated successfully',
      //     orderId: undefined,
      //     inviteId: undefined,
      //     notificationType: NotificationTypeEnum?.TEXT,
      //     channelId: undefined,
      //     poFileId: undefined,
      //     orderType: undefined,
      //   });
      toast.success(
        updateBotDetailsAPIResponse?.data?.message
          ? updateBotDetailsAPIResponse?.data?.message
          : 'Successfully updated'
      );
      // dispatch(
      //   showToast({
      //     canDisplay: true,
      //     message: updateBotDetailsAPIResponse?.data?.message,
      //     responseStatus: 'Success',
      //     type: ErrorVariants.SUCCESS,
      //   })
      // );
    }
  }, [updateBotDetailsAPIResponse]);

  const isSaveDisabled = useMemo(() => {
    return (
      !botDetails?.message?.en?.trim() ||
      !botDetails?.message?.hi?.trim() ||
      selectedOptions?.length === 0
    );
  }, [botDetails, selectedOptions]);
  console.log(botDetails);

  const handleEnableSettings = (val: boolean) => {
    setEnableSettings(val);
  };

  const conditionDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = settingsOptions?.findIndex(
        (item) => item.id === active.id
      );
      const newIndex = settingsOptions?.findIndex(
        (item) => item.id === over?.id
      );
      setSettingsOptions(arrayMove(settingsOptions, oldIndex, newIndex));
    }
  };
  const handleAddCondition = () => {
    setSettingsOptions((prev) => {
      return [
        ...prev,
        {
          id: Date.now().toString(),
          comparisonOperator: ComparisonOperators['Contains'],
          value: '',
        },
      ];
    });
  };

  const handleRemoveCondition = (id: string) => {
    setSettingsOptions((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleUpdateComparisonOperator = (
    id: string,
    condition: ComparisonOperators
  ) => {
    setSettingsOptions((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            comparisonOperator: condition,
          };
        }
        return item;
      });
    });
  };

  const handleUpdateValue = (id: string, value: string) => {
    setSettingsOptions((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            value,
          };
        }
        return item;
      });
    });
  };
  const handleLogicalOperatorChange = (vale: DefaultBotOperatorEnum) => {
    setLogicalOperator(vale);
  };

  return {
    botDetails,
    updateValue,
    openOptionsPopUp,
    setOpenOptionsPopUp,
    fetchBotDetailsAPIResponse,
    onDeleteOption,
    onSaveChanges,
    remainingListOfOptions,
    onAddItemToList,
    selectedOptions,
    setSelectedOptions,
    variableOptions,
    updateSelectedOptions,
    selectedLanguage,
    setSelectedLanguage,
    languageOptions,
    intentOptions,
    isSaveDisabled,
    isPlatForm,
    setSelectIntent,
    botCode,
    setBotCode,
    selectedIntent,
    settingsOptions,
    conditionDragEnd,
    enableSettings,
    handleEnableSettings,
    logicalOperator,
    handleLogicalOperatorChange,
    handleAddCondition,
    handleUpdateValue,
    handleUpdateComparisonOperator,
    handleRemoveCondition,
    setAgentSettings,
    agentSettings,
  };
};
