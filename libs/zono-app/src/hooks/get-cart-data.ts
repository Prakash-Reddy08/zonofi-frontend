import { getFormattedAmount } from '@zonofi/common';
import {
  getActivePoOrderFiles,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useMemo } from 'react';

export const useGetCartData = () => {
  const cartData = useAppSelector(getActivePoOrderFiles);

  const totalSkuCounts = useMemo(
    () =>
      cartData?.reduce((curSku, poFile) => curSku + (poFile.skuCount || 0), 0),
    [cartData]
  );

  const totalOrderValue = useMemo(
    () =>
      getFormattedAmount(
        cartData?.reduce(
          (totalTax, currentPO) =>
            totalTax + Number(currentPO?.totalWithTax ?? 0),
          0
        )
      ),
    [cartData]
  );

  const schemeSavings = useMemo(
    () =>
      getFormattedAmount(
        cartData
          ?.flatMap((data) => data.lines)
          .reduce(
            (acc, i) =>
              (acc +=
                Number(i?.linePrice || 0) -
                Number(i?.discountedLinePrice || 0)),
            0
          )
      ),
    [cartData]
  );

  return { totalSkuCounts, totalOrderValue, schemeSavings };
};
