import { arrayMove } from '@dnd-kit/sortable';
import {
  ComparisonOperators,
  DefaultBotOperatorEnum,
  DefaultBotSettingsOptionInfo,
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  ToastType,
  useAppSelector,
  useLazyListMessageBotsQuery,
  useUpdateMessageBotSettingMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

interface useMessageBotsDefaultSettingsProps {}
export const useMessageBotsDefaultSettings = () => {
  const [params] = useSearchParams();
  const botId = params.get('id');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchBotDetailsAPI, fetchBotDetailsAPIResponse] =
    useLazyListMessageBotsQuery();
  const [updateBotDetailsAPI, updateBotDetailsAPIResponse] =
    useUpdateMessageBotSettingMutation();
  const [settingsOptions, setSettingsOptions] = useState<
    DefaultBotSettingsOptionInfo[]
  >([]);
  const [enableSettings, setEnableSettings] = useState(false);
  const [logicalOperator, setLogicalOperator] =
    useState<DefaultBotOperatorEnum | null>(null);
  const [botName, setBotName] = useState('');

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

  const onSaveChanges = () => {
    updateBotDetailsAPI({
      id: botId,
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        name: botName,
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
      },
    });
  };
  useEffect(() => {
    fetchBotDetailsAPI({
      sellerWorkspaceId: workspaceId,
      id: botId,
      includeAdditionalSettings: true,
    });
  }, [botId]);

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
          ?.startCondition?.logicalOperator || null
      );
      setBotName(fetchBotDetailsAPIResponse.data?.data?.[0]?.name);
    }
  }, [fetchBotDetailsAPIResponse]);

  useEffect(() => {
    if (updateBotDetailsAPIResponse?.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: updateBotDetailsAPIResponse?.data?.message,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (updateBotDetailsAPIResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something Went Wrong, Please try again later.',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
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
  };
};
