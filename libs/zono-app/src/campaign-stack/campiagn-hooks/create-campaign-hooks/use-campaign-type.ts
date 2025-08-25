import { useEffect, useMemo, useState } from 'react';
import { Strings } from '../../../locales';
import { CampaignDetails } from '@zonofi/seller-rtk-store';

export const useCampaignType = (campaignDetails?: CampaignDetails) => {
  const { type = '' } = campaignDetails ?? {};
  const editCampaignType = type.toLowerCase();

  const initialCampaignTypeData = useMemo(
    () => [
      {
        id: 1,
        title: Strings.BOOK_ORDERS,
        description: Strings.DISPLAY_PRODUCTS_PRICE,
        selected: !campaignDetails,
        first: true,
        value: 'order',
      },
      {
        id: 2,
        title: Strings.BOOK_ENQUIRIES,
        description: Strings.DISPLAY_WITHOUT_PRODUCTS_PRICE,
        selected: false,
        last: true,
        value: 'enquiry',
      },
    ],
    [campaignDetails],
  );

  const [campaignTypeData, setCampaignTypeData] = useState(
    initialCampaignTypeData,
  );

  useEffect(() => {
    if (type) {
      setCampaignTypeData((prev) =>
        prev.map((item) => ({
          ...item,
          selected: item.value === editCampaignType,
        })),
      );
    }
  }, [editCampaignType, type]);

  const onCampaignTypePress = (id: number) => {
    setCampaignTypeData((prev) =>
      prev.map((item) => ({ ...item, selected: item.id === id })),
    );
  };

  return { campaignTypeData, onCampaignTypePress };
};
