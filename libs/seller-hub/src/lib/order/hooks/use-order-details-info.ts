import { useMemo } from 'react';
import { PoOrderDetailsResponse } from '@zonofi/zono-money-store';
import { getCalculatedAmount } from '@zonofi/common/functions/format-amount';
import { SVGS } from '../../assets';

export const useOrderDetailsInfo = (poDetailsData: PoOrderDetailsResponse) => {
  const orderRelatedInfo = useMemo(() => {
    if (!poDetailsData) return [];

    return [
      {
        id: 0,
        icon: SVGS.OrderIconGray,
        title: 'Order ID',
        value: `#${poDetailsData.refOrderNumber ?? 'N/A'} • ${
          poDetailsData.skuCount ?? 0
        } SKU’s • ${
          getCalculatedAmount(poDetailsData.totalWithTax ?? 0) ?? 'N/A'
        }`,
      },
      {
        id: 1,
        icon: SVGS.UserIconGray,
        title: 'Ordered By',
        value: poDetailsData.orderedBy || 'N/A',
      },
      ...(poDetailsData?.tags?.length > 0
        ? [
            {
              id: 2,
              icon: SVGS.TagIconGray,
              title: 'Tags',
              value: poDetailsData.tags,
            },
          ]
        : []),
    ];
  }, [poDetailsData]);

  return {
    orderRelatedInfo,
  };
};
