import {
  getWorkspaceId,
  useAppSelector,
  useLazyListMessageBotsQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useMessageBotWelcomeSetting = () => {
  const [params] = useSearchParams();
  const botId = params.get('id');
  const workspaceId = useAppSelector(getWorkspaceId);

  const [openOptionsPopUp, setOpenOptionsPopUp] = useState(false);
  const [botDetails, setBotDetails] = useState<{
    name: string;
    message: string;
    options: {
      id: string;
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    }[];
  }>({
    name: '',
    message: '',
    options: [],
  });

  const menuOptions = [
    {
      id: 'order_now',
      label: 'Order Now',
    },
  ];

  const [fetchBotDetailsAPI, fetchBotDetailsAPIResponse] =
    useLazyListMessageBotsQuery();

  const onRemoveOption = (option) => {
    console.log('option: ', option);
  };

  const updateValue = (key: string, value: string) => {
    setBotDetails((prev) => {
      return { ...prev, [key]: value };
    });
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
        options:
          fetchBotDetailsAPIResponse?.data?.data?.[0]?.additionalSettings?.[0]
            ?.settings?.menuOptions,
      });
    }
    if (fetchBotDetailsAPIResponse?.isError) {
    }
  }, [fetchBotDetailsAPIResponse]);

  console.log(botDetails);

  return {
    botDetails,
    updateValue,
    onRemoveOption,
    openOptionsPopUp,
    setOpenOptionsPopUp,
    fetchBotDetailsAPIResponse,
  };
};
