import { getFormattedAmount } from '@zonofi/common';
import {
  getActivePoOrderFiles,
  useAppSelector,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useCallback, useMemo } from 'react';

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
    return cartData?.flatMap((data) => {
      return data?.orderSourceFiles?.map((file) => {
        let mediaType: 'text' | 'doc' | 'image' = 'text';

        if (file.url === null) {
          mediaType = 'text';
        } else {
          const urlParts = file?.url?.split('?')[0].split('.');
          const extension = urlParts?.[urlParts?.length - 1].toLowerCase();

          if (extension === 'csv' || extension === 'pdf') {
            mediaType = 'doc';
          } else {
            mediaType = 'image';
          }
        }

        return {
          ...file,
          mediaType,
        };
      });
    });
  }, [cartData]);

  return {
    getCart,
    totalSkuCounts,
    totalOrderValue,
    schemeSavings,
    orderSourceFiles,
  };
};
