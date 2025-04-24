import {
  BotSettingsOptionInfo,
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyListMessageBotsQuery,
  useUpdateMessageBotSettingMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useMessageBotWelcomeSetting = () => {
  const [params] = useSearchParams();
  const botId = params.get('id');
  const workspaceId = useAppSelector(getWorkspaceId);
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
  const [openOptionsPopUp, setOpenOptionsPopUp] = useState(false);
  const [botDetails, setBotDetails] = useState<{
    name: string;
    message: string;
  }>({
    name: '',
    message: '',
  });

  const [selectedOptions, setSelectedOptions] = useState<
    BotSettingsOptionInfo[]
  >([]);

  const remainingListOfOptions: BotSettingsOptionInfo[] = useMemo(() => {
    const options = [
      {
        id: 'view_catalogue',
        title: { en: 'View catalogue', hi: '' },
        description: { en: 'Our latest product catalogue & offers', hi: '' },
      },
      {
        id: 'get_quote',
        title: { en: 'Get instant quote', hi: '' },
        description: { en: 'Get quotation for your requirements', hi: '' },
      },
      {
        id: 'view_outstanding',
        title: { en: 'View outstanding', hi: '' },
        description: {
          en: 'The outstanding amount as per our records',
          hi: '',
        },
      },
      {
        id: 'latest_invoice',
        title: { en: 'Get latest invoice', hi: '' },
        description: { en: 'View your most recent invoice', hi: '' },
      },
      {
        id: 'latest_campaign',
        title: { en: 'Latest campaign', hi: '' },
        description: { en: 'Use this option to view latest campaign', hi: '' },
      },
      {
        id: 'repeat_order',
        title: { en: 'Repeat my last order', hi: '' },
        description: { en: 'Reorder last order or get order history', hi: '' },
      },
      {
        id: 'raise_query',
        title: { en: 'Raise a query', hi: '' },
        description: { en: "Submit a query and we'll get back to you", hi: '' },
      },
      {
        id: 'ledger_balance',
        title: { en: 'Get ledger balance', hi: '' },
        description: {
          en: 'Use this option to get the ledger statement',
          hi: '',
        },
      },
    ];
    const idsToRemove = selectedOptions?.map((item) => item?.id);
    return options?.filter((i) => !idsToRemove?.includes(i?.id));
  }, [selectedOptions]);

  const [fetchBotDetailsAPI, fetchBotDetailsAPIResponse] =
    useLazyListMessageBotsQuery();
  const [updateBotDetailsAPI, updateBotDetailsAPIResponse] =
    useUpdateMessageBotSettingMutation();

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
        additionalSettings: [
          {
            ...fetchBotDetailsAPIResponse?.data?.data?.[0]
              ?.additionalSettings?.[0],
            type: 'welcome',
            settings: {
              ...fetchBotDetailsAPIResponse?.data?.data?.[0]
                ?.additionalSettings?.[0]?.settings,
              welcomeMessage: {
                en: botDetails?.message,
              },
              menuOptions: [...selectedOptions],
            },
          },
        ],
      },
    });
  };

  const onAddItemToList = (item: BotSettingsOptionInfo) => {
    let temp = [...selectedOptions];
    temp.push(item);
    setSelectedOptions(temp);
    setOpenOptionsPopUp(!openOptionsPopUp);
  };

  const updateSelectedOptions = (oldId: string, newId: string) => {
    const temp = [...selectedOptions];
    const oldIndex = temp?.findIndex((item) => item?.id === oldId);

    const newData =
      fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]?.settings?.menuOptions?.find(
        (item) => item?.id === newId
      );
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
    });
  }, [botId]);

  useEffect(() => {
    if (fetchBotDetailsAPIResponse?.isSuccess) {
      setBotDetails({
        name: fetchBotDetailsAPIResponse?.data?.data?.[0]?.name,
        message:
          fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
            ?.settings?.welcomeMessage?.en,
      });
      setSelectedOptions(
        fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
          ?.settings?.menuOptions ?? []
      );
    }
    if (fetchBotDetailsAPIResponse?.isError) {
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
      dispatch(
        showToast({
          canDisplay: true,
          message: updateBotDetailsAPIResponse?.data?.message,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [updateBotDetailsAPIResponse]);

  console.log(botDetails);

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
  };
};
