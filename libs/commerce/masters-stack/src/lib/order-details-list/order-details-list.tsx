import React from 'react';
import { SVGS } from '../../../../design-system/src/lib/assets';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
} from '@zonofi/shared';
import { Image, View } from 'react-native';
import {
  LineData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';

/* eslint-disable-next-line */
export interface OrderDetailsListProps {
  data: LineData[];
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
  data,
  selectedIds,
  setSelectedIds,
  setSelectedId,
  setIsOpen,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyGetSchemeQuery();

  const fetchScheme = (id: number) => {
    if (id !== 0) {
      fetch({
        principalWorkspaceId: selectedPrincipal.sellerId,
        id: id,
      });
    }
  };

  const getRowCellDataMap = (orderItems: LineData[]) => {
    const sortedOrderByOrderId =
      [...orderItems].sort(
        (orderItem1, orderItem2) => orderItem2.id - orderItem1.id
      ) ?? []; // in DESC
    return sortedOrderByOrderId.map((item) => {
      return {
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          image: (
            <TouchableOpacity
              onPress={() => {
                selectedIds?.includes(item?.id)
                  ? setSelectedIds(selectedIds.filter((x) => x !== item?.id))
                  : setSelectedIds([...selectedIds, item?.id]);
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <Image
                source={{
                  uri: selectedIds?.includes(item?.id)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </TouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedId(Number(item?.productVariant?.sku));
          },
        },
        productTitle: {
          text: item?.productVariant?.translations[0]?.name ?? '-',
          promotionId: item?.promotionId,
          fetchScheme: fetchScheme,
          offer: response?.data,
          isLoading: response.isFetching,
          offerAppliedImage: (
            <Image
              source={{
                uri: SVGS.DoubleTick,
              }}
            />
          ),
          offerMissedImage: (
            <Image
              source={{
                uri: SVGS.Danger,
              }}
            />
          ),
        },
        pts: getFormattedAmount(Number(item?.unitPrice)),
        tax: `${getFormattedAmount(
          (Number(item.linePriceWithTax) - Number(item.linePrice))
        )}`,
        orderedQty: item?.quantity,
        orderedAmt: getFormattedAmount(
          Number(item?.proratedLinePriceWithTax)
        ),
        invoicedItems: item?.invoice?.totalQty || 0,
        invoicedAmt: item?.invoice?.totalAmount || '-',
        orderSaving: `${getFormattedAmount(
          (Number(item.linePriceWithTax) -
            Number(item.discountedLinePriceWithTax))
        )}`,
        invoicedValue: getFormattedAmount(Number(item?.invoice?.totalAmount)),
        fulfilledOrderQuantity: item?.invoice?.totalQty || '-',
        fulfilledOrderValue: getFormattedAmount(
          Number(item?.invoice?.totalAmount)
        ),
        erpOrderNumber: item?.erpOrderNumber,
        bouncedOrderQuantity: item?.quantity - (item?.invoice?.totalQty || 0),
        recommendedOrderValue: '-',
        scheme: '-',
        division: item?.orderLineMetaData?.divisionName,
        headerDivision: item?.orderLineMetaData?.headDivisionName,
        cfaName: item?.orderLineMetaData?.cfa,
        actualNumberOfPlacedItems: item?.quantity || '-',
        numberOfFulfilledItems: item?.invoice?.totalItems || '-',
        numberOfBouncedItems: item?.quantity - (item?.invoice?.totalItems || 0),
        valueOfBouncedItems: getFormattedAmount(Number(item?.linePriceWithTax)),
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      const temp = data?.map((x: any) => x?.id);
      if (selectedIds?.length !== 0) {
        setSelectedIds([]);
      } else {
        setSelectedIds(temp);
      }
    },
  };
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
};

export default OrderDetailsList;
