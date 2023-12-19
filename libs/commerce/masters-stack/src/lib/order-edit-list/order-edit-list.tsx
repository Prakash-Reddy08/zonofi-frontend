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
import { LineData } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { ReplaceProduct } from '../replace-product/replace-product';

export interface OrderEditListProps {
  data: LineData[];
  setData: (value: LineData[]) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const OrderEditList: React.FC<OrderEditListProps> = ({
  data,
  setData,
  columnConfig,
}) => {
  const getRowCellDataMap = (orderLines: LineData[]) => {
    return orderLines.map((item) => {
      return {
        skuCode: item?.productVariant?.sku ?? '-',
        productTitle: {
          text: item?.productVariant?.translations[0]?.name,
          promotionId:
            item?.promotionIds && !_.isEmpty(item?.promotionIds)
              ? Number(item?.promotionIds[0])
              : 0,
        },
        pts: getFormattedAmount(Number(item?.unitPrice)),
        orderedQty: item?.quantity,
        modifyQty: '',
        orderedAmt: getFormattedAmount(Number(item?.proratedLinePriceWithTax)),
        orderSaving: `${getFormattedAmount(
          Number(item?.linePrice) - Number(item?.discountedLinePrice)
        )}`,
        division: item?.divisionName,
        headerDivision: item?.orderLineMetaData?.headDivisonName,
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
