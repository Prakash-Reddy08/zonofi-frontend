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
}

export const OrderEditList: React.FC<OrderEditListProps> = ({
  data,
  setData,
  columnConfig,
}) => {
  const getRowCellDataMap = (orderLines: EditLineData[]) => {
    return orderLines?.map((item) => {
      return {
        skuCode: item?.skuCode ?? '-',
        productTitle: {
          text: item?.productTitle?.text,
          promotionId:
            item?.productTitle?.promotionId &&
            !_.isEmpty(item?.productTitle?.promotionId)
              ? Number(item?.productTitle?.promotionId[0])
              : 0,
        },
        pts: item?.pts,
        orderedQty: item?.orderedQty,
        modifyQty: item?.newQty,
        orderedAmt: item?.orderedAmt,
        orderSaving: item?.orderSaving,
        division: item?.division,
        headerDivision: item?.headerDivision,
        scheme: '-',
        actions: (
          <>
            <ReplaceProduct />
            <TouchableOpacity onPress={() => {}}>
              <Image source={{ uri: SVGS.DeleteIcon, height: 28, width: 28 }} />
            </TouchableOpacity>
          </>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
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
