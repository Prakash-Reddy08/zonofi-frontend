import { arrayMove } from '@dnd-kit/sortable';
import {
  Channel,
  ComparisonOperators,
  DefaultBotOperatorEnum,
  DefaultBotSettingsOptionInfo,
  dispatch,
  ErrorVariants,
  getActionToastData,
  getWorkspaceId,
  MultiToastType,
  RateUnit,
  showToast,
  updateActionToastData,
  UpdateMessageBotSettingRequest,
  useAppSelector,
  useLazyGetConnectedUsersDataApiQuery,
  useLazyGetCustomIntentsQuery,
  useLazyListMessageBotsQuery,
  useLazyListSurveyFormsQuery,
  useUpdateMessageBotSettingMutation,
} from '@zonofi/seller-rtk-store';
import dayjs, { Dayjs } from 'dayjs';
import moment from 'moment';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// Updated types with Dayjs | string | null support
interface ScheduleData {
  startDate: Dayjs | string | null;
  startTime: Dayjs | string | null;
}

interface RecurringData {
  startDate: Dayjs | string | null;
  startTime: Dayjs | string | null;
  repeatEvery: number;
  repeatType: RateUnit | '';
  endDate: Dayjs | string | null;
  weekDays?: string;
  isTriggerOnDay?: boolean;
  triggerOnDay?: string;
  triggerOnWeekDay?: string;
}

interface InactivityNudgeData {
  enableBotInactivityNudge: boolean;
  /** Body when Enable AI is OFF (manual input) */
  botInactivityNudgeBodyManual: string;
  /** Body when Enable AI is ON (AI input) */
  botInactivityNudgeBodyAI: string;
  enableAIForNudge: boolean;
  sendDelayMinutes: number;
}

interface useMessageBotsDefaultSettingsProps {}

export const useMessageBotsDefaultSettings = ({ isPlatFormBot }) => {
  const [params] = useSearchParams();
  const botId = params.get('id');
  const intent = params.get('intent');
  const actionToastData = useAppSelector(getActionToastData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchBotDetailsAPI, fetchBotDetailsAPIResponse] =
    useLazyListMessageBotsQuery();
  const [updateBotDetailsAPI, updateBotDetailsAPIResponse] =
    useUpdateMessageBotSettingMutation();
  const [surveyFormsListAPI] = useLazyListSurveyFormsQuery();
  const [getConnectedUsersData, getConnectedUsersDataResponse] =
    useLazyGetConnectedUsersDataApiQuery();
  const [settingsOptions, setSettingsOptions] = useState<
    DefaultBotSettingsOptionInfo[]
  >([]);
  const [getCustomIntents, getCustomIntentsResponse] =
    useLazyGetCustomIntentsQuery();
  const [enableSettings, setEnableSettings] = useState(false);
  const [logicalOperator, setLogicalOperator] =
    useState<DefaultBotOperatorEnum | null>(DefaultBotOperatorEnum.AND);
  const [botName, setBotName] = useState('');
  const [enableScheduling, setEnableScheduling] = useState(false);
  const [enableRecurrence, setEnableRecurrence] = useState(false);
  const [enableAudience, setEnableAudience] = useState(false);
  const [agentSettings, setAgentSettings] = useState(false);
  const [enableSurveyFormInWelcomeMenu, setEnableSurveyFormInWelcomeMenu] =
    useState(false);
  const [enableSurveyFormInSupportMenu, setEnableSurveyFormInSupportMenu] =
    useState(false);
  const [surveyFormModalType, setSurveyFormModalType] = useState<
    'welcomeMenu' | 'supportMenu' | ''
  >('');
  const [selectedDynamicSegments, setSelectedDynamicSegments] = useState<
    { id: string; name: string }[]
  >([]);
  const [selectedCustomers, setSelectedCustomers] = useState<
    { id: string; name: string; phoneNumber: string; distributorCode: string }[]
  >([]);
  const [openModal, setOpenModal] = useState<{
    type: 'segments' | 'dynamicSegments' | 'customers' | 'surveyForms' | '';
    isOpen: boolean;
  }>({
    type: '',
    isOpen: false,
  });
  const [selectedSegments, setSelectedSegments] = useState<
    { id: string; name: string }[]
  >([]);
  const [
    selectedSurveyFormsInWelcomeMenu,
    setSelectedSurveyFormsInWelcomeMenu,
  ] = useState<{ id: string; name: string }[]>([]);
  const [
    selectedSurveyFormsInSupportMenu,
    setSelectedSurveyFormsInSupportMenu,
  ] = useState<{ id: string; name: string }[]>([]);
  const [audienceOperator, setAudienceOperator] =
    useState<DefaultBotOperatorEnum>(DefaultBotOperatorEnum.AND);
  const [scheduleData, setScheduleData] = useState<ScheduleData>({
    startDate: null,
    startTime: null,
  });
  const [addedAudienceToastState, setAddedAudienceToastState] = useState({
    displayToast: false,
    toastMessage: '',
  });
  const [recurringData, setRecurringData] = useState<RecurringData>({
    startDate: null,
    startTime: null,
    repeatEvery: 1,
    repeatType: '',
    endDate: null,
    weekDays: '',
    isTriggerOnDay: false,
    triggerOnDay: '',
    triggerOnWeekDay: '',
  });
  const [inactivityNudgeData, setInactivityNudgeData] =
    useState<InactivityNudgeData>({
      enableBotInactivityNudge: false,
      botInactivityNudgeBodyManual: '',
      botInactivityNudgeBodyAI: '',
      enableAIForNudge: false,
      sendDelayMinutes: 10,
    });

  // Helper function to update inactivity nudge data
  const updateInactivityNudgeData = useCallback(
    (updates: Partial<InactivityNudgeData>) => {
      setInactivityNudgeData((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  // Memoized handler for body text: isAI true = AI-on input, false = manual input (persistent per toggle state)
  const handleBotInactivityNudgeBodyChange = useCallback(
    (value: string, isAI: boolean) => {
      if (value.length <= 1024) {
        updateInactivityNudgeData(
          isAI
            ? { botInactivityNudgeBodyAI: value }
            : { botInactivityNudgeBodyManual: value }
        );
      }
    },
    [updateInactivityNudgeData]
  );
  const configId = useMemo(() => {
    return (
      getConnectedUsersDataResponse?.data?.find((item) => item?.isDefault)
        ?.id || ''
    );
  }, [getConnectedUsersDataResponse]);
  const formatDateTime = (
    value: Dayjs | string | null,
    format: string
  ): string => {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value.format(format);
  };

  const formatRecurringStartDateTime = (
    date: Dayjs | string | null,
    time: Dayjs | string | null
  ): string => {
    if (!date || !time) return '';

    let dateStr = '';
    let timeStr = '';

    if (typeof date === 'string') {
      dateStr = date;
    } else {
      dateStr = date.format('YYYY-MM-DD');
    }

    if (typeof time === 'string') {
      timeStr = time;
    } else {
      timeStr = time.format('HH:mm:ss');
    }

    // Create ISO string with IST timezone (+05:30)
    return `${dateStr}T${timeStr}+05:30`;
  };

  const handleDragEnd = (event) => {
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
  const defaultIntentsOptions = useMemo(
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
  const [selectedIntent, setSelectIntent] = useState<string>(
    intent || 'no intent'
  );

  const [intentOptions, setintentOptions] = useState(defaultIntentsOptions);
  const [botCode, setBotCode] = useState<string>('');

  const handleEnableSettings = (val: boolean) => {
    setEnableSettings(val);
  };

  const handleLogicalOperatorChange = (vale: DefaultBotOperatorEnum) => {
    setLogicalOperator(vale);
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

  const validateScheduleData = (): boolean => {
    if (enableScheduling) {
      return !!(scheduleData.startDate && scheduleData.startTime);
    }
    return true;
  };

  const validateRecurringData = (): boolean => {
    if (enableRecurrence) {
      return !!(
        recurringData.startDate &&
        recurringData.startTime &&
        recurringData.repeatEvery > 0 &&
        recurringData.repeatType &&
        recurringData.endDate
      );
    }
    return true;
  };
  const isValidIntent = ['welcome', 'campaign', 'unknown'].includes(
    selectedIntent
  );

  console.log('scheduleData: ', scheduleData);
  console.log('recurringData: ', recurringData);

  const onSaveChanges = () => {
    const scheduleOptions: UpdateMessageBotSettingRequest['body']['scheduleOptions'] =
      {
        occurrence: enableRecurrence ? 'recurring' : 'one-off',
      };

    if (enableScheduling) {
      scheduleOptions.date = formatDateTime(
        scheduleData.startDate,
        'YYYY-MM-DD'
      );
      scheduleOptions.time = formatDateTime(scheduleData.startTime, 'HH:mm');
    } else if (enableRecurrence) {
      // For recurrence, startDate should include time in IST format
      scheduleOptions.startDate = formatRecurringStartDateTime(
        recurringData.startDate,
        recurringData.startTime
      );
      scheduleOptions.recurringType = 'cron';
      scheduleOptions.repeatFrequency = recurringData.repeatEvery;
      if (recurringData.repeatType) {
        scheduleOptions.repeatType = recurringData.repeatType;
      }
      const endDate = formatDateTime(recurringData.endDate, 'YYYY-MM-DD');
      scheduleOptions.endDate = endDate ? `${endDate}T00:00:00+05:30` : '';
      if (recurringData.repeatType !== RateUnit.DAY) {
        scheduleOptions.weekDays = recurringData.weekDays;
        scheduleOptions.triggerOnDay = !recurringData.isTriggerOnDay
          ? recurringData.triggerOnWeekDay
          : recurringData.triggerOnDay;
      }
    }
    const areAudienceSettingsEnabled =
      selectedDynamicSegments.length > 0 ||
      selectedSegments.length > 0 ||
      selectedCustomers.length > 0;
    const body: UpdateMessageBotSettingRequest['body'] = {
      name: botName,
      intent:
        selectedIntent && selectedIntent !== 'no intent'
          ? selectedIntent
          : null,
      code: botCode,
      settings: {
        whatsApp: {
          ...(fetchBotDetailsAPIResponse?.data?.data?.[0]?.settings?.whatsApp ??
            {}),
          isEnabled: enableSettings,
          startCondition: {
            ...(fetchBotDetailsAPIResponse?.data?.data?.[0]?.settings?.whatsApp
              ?.startCondition ?? {}),
            logicalOperator,
            comparisons: settingsOptions,
          },
          ...(areAudienceSettingsEnabled
            ? {
                audience: {
                  segments: enableAudience ? selectedDynamicSegments : [],
                  channels: enableAudience ? selectedSegments : [],
                  customers: enableAudience ? selectedCustomers : [],
                  operator: audienceOperator,
                },
              }
            : {}),
          ...(inactivityNudgeData.enableBotInactivityNudge &&
          (inactivityNudgeData.enableAIForNudge
            ? inactivityNudgeData.botInactivityNudgeBodyAI
            : inactivityNudgeData.botInactivityNudgeBodyManual)
            ? {
                inactiveMessage: {
                  isEnabled: inactivityNudgeData.enableBotInactivityNudge,
                  message: inactivityNudgeData.enableAIForNudge
                    ? inactivityNudgeData.botInactivityNudgeBodyAI
                    : inactivityNudgeData.botInactivityNudgeBodyManual,
                  sendDelayMinutes: inactivityNudgeData.sendDelayMinutes,
                  enablePersonalizedMessage:
                    inactivityNudgeData.enableAIForNudge,
                },
              }
            : {}),
        },
      },
      ...(enableScheduling || enableRecurrence ? { scheduleOptions } : {}),
    };
    if (botId === 'sales-welcome') {
      body['additionalSettings'] = [
        {
          type: 'sales-welcome',
          waConfigId: configId,
          settings: {
            salesParentMenuOptions: [
              {
                id: 'clock_in',
                title: {
                  en: 'Clock in',
                  hi: 'कैटलॉग देखें',
                },
                description: {
                  en: 'Log in your attendance',
                  hi: 'हमारा नवीनतम उत्पाद कैटलॉग और ऑफ़र',
                },
              },
              {
                id: 'select_customer',
                title: {
                  en: 'Select Customer',
                  hi: 'तुरंत कोट प्राप्त करें',
                },
                description: {
                  en: 'Select customer and start retailing',
                  hi: 'अपनी आवश्यकताओं के लिए कोटेशन प्राप्त करें',
                },
              },
              ...(enableSurveyFormInWelcomeMenu &&
              selectedSurveyFormsInWelcomeMenu
                ? selectedSurveyFormsInWelcomeMenu.map((item) => ({
                    id: 'survey_form',
                    title: {
                      en: item?.name,
                      hi: item?.name,
                    },
                    description: {
                      en: 'Please fill the form',
                      hi: 'Please fill the form',
                    },
                    name: item?.name,
                    formId: item?.id,
                  }))
                : []),
            ],
            salesCheckInMenuOptions: [
              {
                id: 'order_now',
                title: {
                  en: 'Order now',
                  hi: 'Order now',
                },
                description: {
                  en: 'Order via a catalogue link',
                  hi: 'Order via a catalogue link',
                },
              },
              {
                id: 'view_outstanding',
                title: {
                  en: 'View outstanding',
                  hi: 'View outstanding',
                },
                description: {
                  en: 'Get to know your outstanding amount',
                  hi: 'Get to know your outstanding amount',
                },
              },
              {
                id: 'repeat_last_order',
                title: {
                  en: 'Repeat last order',
                  hi: 'Repeat last order',
                },
                description: {
                  en: 'Reorder your last ordered items',
                  hi: 'Reorder your last ordered items',
                },
              },
              {
                id: 'checkout_customer',
                title: {
                  en: 'Checkout customer',
                  hi: 'Checkout customer',
                },
                description: {
                  en: 'Checkout from a customer',
                  hi: 'Checkout from a customer',
                },
              },
              {
                id: 'switch_customer',
                title: {
                  en: 'Switch customer',
                  hi: 'Switch customer',
                },
                description: {
                  en: 'Switch to a different customer',
                  hi: 'Switch to a different customer',
                },
              },
              {
                id: 'clock_out',
                title: {
                  en: 'Clock out',
                  hi: 'Clock out',
                },
                description: {
                  en: 'Clock out',
                  hi: 'Clock out',
                },
              },
              ...(enableSurveyFormInSupportMenu &&
              selectedSurveyFormsInSupportMenu
                ? selectedSurveyFormsInSupportMenu.map((item) => ({
                    id: 'survey_form',
                    title: {
                      en: item?.name,
                      hi: item?.name,
                    },
                    description: {
                      en: 'Please fill the form',
                      hi: 'Please fill the form',
                    },
                    name: item?.name,
                    formId: item?.id,
                  }))
                : []),
            ],
          },
        },
      ];
    }

    if (isValidIntent) {
      body['additionalSettings'] = [
        {
          type: selectedIntent,
          settings: {
            agentSettings: {
              enableB2COrderAgent: agentSettings,
            },
          },
        },
      ];
    }
    if (!areAudienceSettingsEnabled) {
      delete body.settings.whatsApp.audience;
    }
    updateBotDetailsAPI({
      id: botId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body,
    });
  };

  const handleScheduleChange = (
    field: keyof ScheduleData,
    value: Dayjs | string | null
  ) => {
    setScheduleData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleRecurringChange = (
    field: keyof RecurringData,
    value: Dayjs | string | number | null | boolean
  ) => {
    setRecurringData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleScheduling = () => {
    if (!enableScheduling) {
      setEnableRecurrence(false);
    }
    setEnableScheduling((prev) => !prev);
  };

  const toggleRecurrence = () => {
    if (!enableRecurrence) {
      setEnableScheduling(false);
    }
    setEnableRecurrence((prev) => !prev);
  };

  const handleRemoveSegment = (id: string) => {
    setSelectedSegments((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };
  const handleRemoveDynamicSegment = (id: string) => {
    setSelectedDynamicSegments((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };
  const handleRemoveCustomer = (id: string) => {
    setSelectedCustomers((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const removeWelcomeMenuSurveyFormItem = (id: string) => {
    setSelectedSurveyFormsInWelcomeMenu((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };
  const removeSupportMenuSurveyFormItem = (id: string) => {
    setSelectedSurveyFormsInSupportMenu((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const fetchData = async (search: string) => {
    const response = await surveyFormsListAPI({
      params: {
        workspaceId: workspaceId,
        sellerWorkspaceId: workspaceId,
        pageNo: 1,
        pageSize: 20,
        searchKey: search,
      },
    }).unwrap();

    return (response?.data || []).map((form) => ({
      id: form.id,
      title: form.title,
    }));
  };
  useEffect(() => {
    fetchBotDetailsAPI({
      sellerWorkspaceId: workspaceId,
      id: botId,
      includeAdditionalSettings: true,
      includeScheduleOptions: true,
      isPlatForm: isPlatFormBot ?? false,
    });
  }, [botId]);
  useEffect(() => {
    if (getCustomIntentsResponse?.isSuccess) {
      const getEachIntent =
        getCustomIntentsResponse?.data?.map((each) => ({
          label: each?.name,
          value: each?.name,
        })) ?? [];
      console.log(getEachIntent, 'return the getEachIntent');
      setintentOptions((prev) => [...prev, ...getEachIntent]);
    }
  }, [getCustomIntentsResponse]);
  useEffect(() => {
    getConnectedUsersData({
      sellerWorkspaceId: workspaceId,
    });
    getCustomIntents({
      sellerWorkspaceId: workspaceId,
    });
  }, []);
  useEffect(() => {
    if (!addedAudienceToastState.displayToast) return () => {};
    const timeout = setTimeout(() => {
      setAddedAudienceToastState({
        toastMessage: '',
        displayToast: false,
      });
    }, 2000);
    return () => clearTimeout(timeout);
  }, [addedAudienceToastState]);
  useEffect(() => {
    if (
      !fetchBotDetailsAPIResponse.isFetching &&
      fetchBotDetailsAPIResponse.isSuccess
    ) {
      const settingOptions =
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings.whatsApp
          ?.startCondition?.comparisons || [];
      setSettingsOptions(settingOptions);
      setEnableSettings(
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings.whatsApp
          ?.isEnabled || false
      );
      setLogicalOperator(
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings?.whatsApp
          ?.startCondition?.logicalOperator || DefaultBotOperatorEnum.AND
      );
      setBotName(fetchBotDetailsAPIResponse.data?.data?.[0]?.name);
      setBotCode(fetchBotDetailsAPIResponse.data?.data?.[0]?.code);
      if (fetchBotDetailsAPIResponse.data?.data?.[0]?.scheduleOptions) {
        const scheduleOptions =
          fetchBotDetailsAPIResponse.data?.data?.[0]?.scheduleOptions;
        if (scheduleOptions.occurrence === 'one-off') {
          setEnableScheduling(true);
          setEnableRecurrence(false);
          const istTime = moment
            .utc(scheduleOptions.startDate)
            .tz('Asia/Kolkata');
          const formattedDate = istTime.format('YYYY-MM-DD');
          setScheduleData({
            startDate: formattedDate,
            startTime: dayjs(istTime.toString()),
          });
        } else if (scheduleOptions.occurrence === 'recurring') {
          const scheduleOptions =
            fetchBotDetailsAPIResponse.data?.data?.[0]?.scheduleOptions;
          setEnableScheduling(false);
          setEnableRecurrence(true);
          const istStartDate = moment
            .utc(scheduleOptions.startDate)
            .tz('Asia/Kolkata');
          const formattedStartDate = moment(scheduleOptions.startDate).format(
            'YYYY-MM-DD'
          );
          const formattedEndDate = moment(scheduleOptions.endDate).format(
            'YYYY-MM-DD'
          );
          setRecurringData({
            startDate: formattedStartDate,
            startTime: dayjs(istStartDate.toString()),
            repeatEvery: scheduleOptions.repeatFrequency,
            repeatType: scheduleOptions.repeatType,
            endDate: formattedEndDate,
            isTriggerOnDay:
              scheduleOptions.repeatType === RateUnit.MONTH &&
              !scheduleOptions.weekDays,
            triggerOnDay: scheduleOptions.triggerOnDay,
            triggerOnWeekDay: scheduleOptions.triggerOnDay,
            weekDays: scheduleOptions.weekDays,
          });
        }
      }
      if (
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings?.whatsApp?.audience
      ) {
        const audience =
          fetchBotDetailsAPIResponse.data?.data?.[0]?.settings?.whatsApp
            ?.audience;
        const channels = audience?.channels || [];
        const segments = audience?.segments || [];
        const customers = audience?.customers || [];
        if (!channels.length && !segments.length && !customers.length) {
          setEnableAudience(false);
        } else {
          setEnableAudience(true);
        }
        setAudienceOperator(audience.operator);
        setSelectedSegments(channels);
        setSelectedDynamicSegments(segments);
        setSelectedCustomers(customers);
      } else {
        setEnableAudience(false);
      }
      const inactiveMessageData = (
        fetchBotDetailsAPIResponse.data?.data?.[0]?.settings?.whatsApp as any
      )?.inactiveMessage;
      if (inactiveMessageData) {
        const isAI = inactiveMessageData?.enablePersonalizedMessage || false;
        const message = inactiveMessageData?.message || '';
        setInactivityNudgeData({
          enableBotInactivityNudge: inactiveMessageData?.isEnabled || false,
          botInactivityNudgeBodyManual: isAI ? '' : message,
          botInactivityNudgeBodyAI: isAI ? message : '',
          enableAIForNudge: isAI,
          sendDelayMinutes: inactiveMessageData?.sendDelayMinutes || 10,
        });
      } else {
        setInactivityNudgeData({
          enableBotInactivityNudge: false,
          botInactivityNudgeBodyManual: '',
          botInactivityNudgeBodyAI: '',
          enableAIForNudge: false,
          sendDelayMinutes: 10,
        });
      }
      if (
        fetchBotDetailsAPIResponse.data?.data?.[0]?.additionalSettings &&
        fetchBotDetailsAPIResponse.data?.data?.[0]?.additionalSettings?.length
      ) {
        const settings =
          fetchBotDetailsAPIResponse.data?.data?.[0]?.additionalSettings?.[0]
            ?.settings;
        if (settings) {
          setAgentSettings(
            settings?.agentSettings?.enableB2COrderAgent || false
          );
          // setAgentSettings(true);
          // Survey form settings
          const surveyFormWelcome = settings?.salesParentMenuOptions?.filter(
            (item) => item.id === 'survey_form'
          );

          if (surveyFormWelcome) {
            setSelectedSurveyFormsInWelcomeMenu(
              surveyFormWelcome.map((item) => {
                return {
                  id: item.formId,
                  name: item?.name || '',
                };
              })
            );
            setEnableSurveyFormInWelcomeMenu(true);
          }
          const surveyFormSupport = settings?.salesCheckInMenuOptions?.filter(
            (item) => item.id === 'survey_form'
          );
          if (surveyFormSupport) {
            setSelectedSurveyFormsInSupportMenu(
              surveyFormSupport.map((item) => {
                return {
                  id: item.formId,
                  name: item?.name || '',
                };
              })
            );
            setEnableSurveyFormInSupportMenu(true);
          }
        }
      }
    }
  }, [fetchBotDetailsAPIResponse]);

  useEffect(() => {
    if (updateBotDetailsAPIResponse?.isSuccess) {
      // dispatch(
      //   showToast({
      //     canDisplay: true,
      //     message: updateBotDetailsAPIResponse?.data?.message,
      //     responseStatus: 'Success',
      //     type: ErrorVariants.SUCCESS,
      //   })
      // );
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Update bot settings',
          description: 'The bot has been successfully updated',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (updateBotDetailsAPIResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Failed to updated bot settings`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [updateBotDetailsAPIResponse]);

  return {
    settingsOptions,
    handleDragEnd,
    enableSettings,
    handleEnableSettings,
    logicalOperator,
    handleLogicalOperatorChange,
    handleAddCondition,
    botName,
    setBotName,
    handleRemoveCondition,
    handleUpdateComparisonOperator,
    handleUpdateValue,
    onSaveChanges,
    updateBotDetailsAPIResponse,
    enableScheduling,
    toggleScheduling,
    toggleRecurrence,
    enableRecurrence,
    scheduleData,
    handleScheduleChange,
    recurringData,
    handleRecurringChange,
    validateScheduleData,
    validateRecurringData,
    enableAudience,
    agentSettings,
    setAgentSettings,
    setEnableAudience,
    openModal,
    setOpenModal,
    selectedSegments,
    setSelectedSegments,
    handleRemoveSegment,
    selectedDynamicSegments,
    setSelectedDynamicSegments,
    setAudienceOperator,
    audienceOperator,
    selectedCustomers,
    setSelectedCustomers,
    handleRemoveCustomer,
    handleRemoveDynamicSegment,
    addedAudienceToastState,
    setAddedAudienceToastState,
    enableSurveyFormInWelcomeMenu,
    setEnableSurveyFormInWelcomeMenu,
    enableSurveyFormInSupportMenu,
    setEnableSurveyFormInSupportMenu,
    selectedSurveyFormsInWelcomeMenu,
    setSelectedSurveyFormsInWelcomeMenu,
    selectedSurveyFormsInSupportMenu,
    setSelectedSurveyFormsInSupportMenu,
    surveyFormModalType,
    setSurveyFormModalType,
    fetchData,
    removeWelcomeMenuSurveyFormItem,
    removeSupportMenuSurveyFormItem,
    setSelectIntent,
    selectedIntent,
    botCode,
    setBotCode,
    intentOptions,
    isValidIntent,
    actionToastData,
    inactivityNudgeData,
    updateInactivityNudgeData,
    handleBotInactivityNudgeBodyChange,
  };
};
