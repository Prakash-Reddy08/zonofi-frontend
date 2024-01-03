import React, { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import { EditLineData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ReplaceProduct } from '../replace-product/replace-product';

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
  const getRowCellDataMap = (orderLines: EditLineData[]) => {
    return orderLines?.map((item) => {
      return {
        sequence: item?.sequence ?? '-',
        skuCode: {
          title: item?.skuCode ?? '-',
          image: <></>,
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedId(Number(item?.productVariantId));
          },
        },
        dtProductTitle: item?.distributorProductName ?? '-',
        productTitle: {
          text: item?.productTitle?.text,
          promotionId: item?.productTitle?.promotionId
            ? item?.productTitle?.promotionId
            : 0,
        },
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
                updateEditableData('deleteLine', item?.productVariantId, {
                  ...item,
                  isEdited: true,
                })
              }
            >
              <Image source={{ uri: SVGS.DeleteIcon, height: 28, width: 28 }} />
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
    SVGS.SortIcon,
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
