import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ThemeContext,
  ProductQuantityInfo,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { TouchableOpacity, View, Text } from 'react-native';
import {
  EditLineData,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AddToOrder, TextWithOffer } from '@zonofi/seller-design-system';
import { TexWithTruncate } from '@zonofi/shared';
import { OrderStatusTags } from '@zonofi/commerce-common';
export interface PoOrderEditListProps {
  data: EditLineData[];
  setData: (value: EditLineData[]) => void;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string
  ) => void;
  poFileId: string;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  setSelectedProductId: (id: string) => void;
  setIsOpen: (state: boolean) => void;
  orderStatus: string;
}

export const PoOrderEditList: React.FC<PoOrderEditListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  setIsOpen,
  setSelectedProductId,
  poFileId,
  updateEditableData,
  orderStatus,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  const getSequence = (sequenceNumber: any, array: EditLineData[]) => {
    const sequence = Number(sequenceNumber);
    const isZero = array.find((item: any) => item.sequence === 0);
    if (isZero) {
      return sequence + 1;
    }
    return sequence;
  };

  const renderStatus = (status: string) => {
    if (status === 'ORDER_CREATED') {
      return 'AddingItems';
    } else if (status === 'MAPPED' || status === 'MAPPING') {
      return 'MAPPED';
    } else {
      return status;
    }
  };

  const getRowCellDataMap = (orderItems: EditLineData[]) => {
    return orderItems.map((item) => {
      return {
        sequence: item?.sequence?.toString()
          ? getSequence(item?.sequence, orderItems)
          : '-',
        skuCode: {
          title: item?.skuCode,
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            item?.skuCode && setSelectedProductId(item?.skuCode);
          },
        },
        productTitle: (
          <TextWithOffer
            text={item?.productTitle?.text}
            promotionId={item?.productTitle?.promotionId ?? 0}
            segments={item?.segments ?? []}
          />
        ),
        dtProductTitle: (
          <TexWithTruncate title={item?.distributorProductName ?? '-'} />
        ),
        orderNo: {
          title: item?.orderNumber,
          isHyperLink: true,
          navigate: () => item?.orderId && handleNavigate(item.orderId),
        },
        status: item?.status ? (
          <OrderStatusTags
            orderStatus={renderStatus(item?.status)}
            inList={true}
          />
        ) : (
          '-'
        ),
        packSize: item?.packSize ?? '-',
        pts: item?.pts,
        orderedAmt: item?.orderedAmt,
        tax: item?.tax,
        orderSaving: item?.orderSaving,
        uploadedQty: item.uploadedQty,
        orderedQty: item?.orderNumber ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ProductQuantityInfo
              orderedQty={item?.orderedQty ?? 0}
              uploadedQty={item?.uploadedQty ?? 0}
              minOrderQty={item?.minOrderQty ?? 0}
            />
            <Text
              style={{
                color: theme.text.primary,
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginLeft: 20,
              }}
            >
              {item?.orderedQty}
            </Text>
          </View>
        ) : (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {item?.skuCode?.length > 0 && (
              <View style={{ flexDirection: 'row' }}>
                <View
                  style={{
                    marginRight: -10,
                    alignSelf: 'center',
                    zIndex: 420000,
                  }}
                >
                  <ProductQuantityInfo
                    orderedQty={item?.orderedQty ?? 0}
                    uploadedQty={item?.uploadedQty ?? 0}
                    minOrderQty={item?.minOrderQty ?? 0}
                  />
                </View>
                <AddToOrder
                  product={item as any}
                  productInOrder={item}
                  setOrderData={updateEditableData}
                  showDelete={false}
                  fromPoDetails={true}
                  alignment={'center'}
                />
              </View>
            )}

            {/* {item?.poFileLineId && (
              <ReplaceProduct
                currentLineData={item}
                parentListData={data}
                poFileId={poFileId}
                updateEditableData={updateEditableData}
                isMapped={item?.skuCode?.length > 0}
                fromPODetails={true}
              />
            )} */}
            {item?.skuCode?.length > 1 && (
              <TouchableOpacity
                onPress={() =>
                  updateEditableData(
                    'deleteLine',
                    item?.productVariantId,
                    {
                      ...item,
                      isEdited: true,
                    },
                    item?.poFileLineId
                  )
                }
              >
                <CustomSvg
                  svg={SVGS.DeleteIcon}
                  height={28}
                  width={28}
                  colors={{}}
                />
              </TouchableOpacity>
            )}
          </View>
        ),
      };
    });
  };
  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh', zIndex: -1 }}
    >
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        minHeight={'72vh'}
        maxHeight={'72vh'}
      />
    </View>
  );
};

export default PoOrderEditList;
