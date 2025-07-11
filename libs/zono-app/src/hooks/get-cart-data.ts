import { getFormattedAmount } from '@zonofi/common';
import {
  dispatch,
  getActivePoOrderFiles,
  updateDefaultOrderSourceFiles,
  useAppSelector,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useCallback, useEffect, useMemo } from 'react';
import { mapOrderSourceFilesWithMediaType } from '../helpers';

export const useGetCartData = ({
  sellerWorkspaceId,
  customerId,
}: {
  sellerWorkspaceId: string;
  customerId: string;
}) => {
  const [fetchCart] = useLazyGetCartQuery();
  const cartData = useAppSelector(getActivePoOrderFiles);

  const getCart = useCallback(() => {
    if (!isEmpty(customerId) && !isEmpty(sellerWorkspaceId))
      fetchCart({
        workspaceId: sellerWorkspaceId,
        params: {
          sellerWorkspaceId,
          customerId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
  }, [customerId, sellerWorkspaceId, fetchCart]);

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

  const orderSourceFiles = useMemo(() => {
    return cartData?.flatMap((data) =>
      mapOrderSourceFilesWithMediaType(data?.orderSourceFiles)
    );
  }, [cartData]);

  useEffect(() => {
    if (orderSourceFiles?.length) {
      dispatch(updateDefaultOrderSourceFiles(orderSourceFiles));
    }
  }, [orderSourceFiles]);

  return {
    getCart,
    totalSkuCounts,
    totalOrderValue,
    schemeSavings,
    orderSourceFiles,
  };
};
