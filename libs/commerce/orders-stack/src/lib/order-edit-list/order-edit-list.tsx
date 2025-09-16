import React, { useContext } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import {
  AllInclusiveTable,
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  EditLineData,
  BeforeConfirmedOrderStatuses,
  ColumnConfig,
  ColumnKey,
  useUpdateQtyOrRemapOrderMutation,
  useAppSelector,
  getWorkspaceId,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import { ReplaceProduct } from '../replace-product/replace-product';
import { TexWithTruncate } from '@zonofi/shared';
import { TextWithOffer } from '@zonofi/seller-design-system';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import _ from 'lodash';

export interface OrderEditListProps {
  data: EditLineData[];
  setData: (value: EditLineData[]) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
  importSource: string;
  poFileId: string;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
}

export const OrderEditList: React.FC<OrderEditListProps> = ({
  data,
  setData,
  columnConfig,
  updateEditableData,
  setSelectedId,
  setIsOpen,
  importSource,
  poFileId,
  setSortBy,
  sortDirection,
  setSortDirection,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [editOrder, editOrderResponse] = useUpdateQtyOrRemapOrderMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const getTitle = (mainText: string) =>
    mainText?.length > 20 ? (
      <CustomPopUp
        icon={
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              padding: 0,
              margin: 0,
              marginBottom: 3,
            }}
          >
            {titleTruncate(mainText ?? '-', 20)}
          </Text>
        }
        arrow={true}
        color={'#9399B0'}
        event={'hover'}
        content={
          <span
            style={{
              color: colors.white.color,
              ...theme.fontConfig.regular,
            }}
          >
            {mainText}
          </span>
        }
        padding={'10px'}
        border={{
          borderRadius: 3,
        }}
      />
    ) : (
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 16,
          padding: 0,
          margin: 0,
          marginBottom: 3,
        }}
      >
        {mainText}
      </Text>
    );

  const getRowCellDataMap = (orderLines: EditLineData[]) => {
    return orderLines
      ?.filter((x) => !x.deleted)
      ?.map((item, index) => {
        console.log(item?.status, 'ORDER EDIT LIST STATUS');
        return {
          sequence:
            item?.sequence === 0
              ? item?.sequence + 1
              : item?.sequence
                ? item?.sequence + 1
                : '-',
          skuCode: {
            title: item?.skuCode ?? '-',
            image: <></>,
            isHyperLink: true,
            navigate: () => {
              setIsOpen(true);
              setSelectedId(Number(item?.productVariantId));
            },
          },
          dtProductTitle: (
            <TexWithTruncate title={item?.uploadedProductName ?? '-'} />
          ),
          productTitle: (
            <TextWithOffer
              text={item?.productTitle?.text}
              promotionId={item?.productTitle?.promotionId ?? 0}
              segments={item?.segments ?? []}
              discountDetails={
                item?.status &&
                //@ts-ignore
                BeforeConfirmedOrderStatuses.includes(item?.status)
                  ? {
                      oldPrice: item?.unitPrice || 0,
                      newPrice: item?.unitPrice || 0,
                      quantity: item?.newQty || 0,
                      discount: item?.discount || 0,
                    }
                  : undefined
              }
              updateDiscount={({ discountType, discount }) => {
                const productVariantId = item.productVariantId;
                const actionType = 'UpdateLine';
                const updatedLineData: EditLineData = {
                  ...item,
                  discount,
                  discountType,
                };
                updateEditableData(
                  actionType,
                  productVariantId || 0,
                  updatedLineData
                );
              }}
            />
          ),
          pts: getFormattedAmount(item?.pts),
          uploadedQty: item?.uploadedQty ? item?.uploadedQty : '-',
          multiMapping: item?.multiMapping ? item?.multiMapping : '-',
          orderedQty: {
            product: item,
            productInOrder: item,
            setOrderData: updateEditableData,
            showDelete: false,
          },
          orderedAmt: getFormattedAmount(item?.orderedAmt),
          actions: (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              {importSource !== 'manual' && item?.poFileLineId && (
                <ReplaceProduct
                  currentLineData={item}
                  parentListData={data}
                  poFileId={poFileId}
                  updateEditableData={updateEditableData}
                />
              )}
              <TouchableOpacity
                onPress={() =>
                  updateEditableData('deleteLine', item?.productVariantId, item)
                }
              >
                <CustomSvg
                  svg={SVGS.DeleteIcon}
                  height={28}
                  width={28}
                  colors={{}}
                />
              </TouchableOpacity>
            </View>
          ),
        };
      });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    { checkboxIcon: '', handleCheckboxClick: () => {} }
  );
  return (
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
    />
  );
};
