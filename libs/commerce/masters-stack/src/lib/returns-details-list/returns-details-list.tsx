import React, { useContext, useState } from 'react';
import { SVGS } from '../../../../design-system/src/lib/assets';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ExpiredReturnType,
  NotExpiredReturnType,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import { View, Text } from 'react-native';
import { CreateReturnData } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';
import { Divider } from 'react-native-paper';

/* eslint-disable-next-line */
export interface ReturnsDetailsListProps {
  data: CreateReturnData[];
  isEdit: boolean;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (id: number) => void;
}

export const ReturnsDetailsList: React.FC<ReturnsDetailsListProps> = ({
  data,
  isEdit,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);

  const getReturnType = (type: string) => {
    const allTypes = [
      ...Object.entries(ExpiredReturnType),
      ...Object.entries(NotExpiredReturnType),
    ];
    const found = allTypes.find((x) => x[1] === type);
    if (found) return found[0].replace(/([a-z])([A-Z])/g, '$1 $2');
    return '-';
  };

  const getRowCellDataMap = (returns: CreateReturnData[]) => {
    return returns.map((item) => {
      return {
        batchNumber: item?.selectedBatch?.batchCode,
        title: [
          item?.productVariant?.name,
          <Text
            style={{
              fontSize: 14,
              color: theme.table.underline,
              ...theme.fontConfig.regular,
              padding: 0,
              margin: 0,
              marginBottom: 3,
              textDecorationLine: 'underline',
            }}
            onPress={() => {
              setProductId(item?.productVariant?.id || 0);
              setOpenDrawer(true);
            }}
          >
            {item?.productVariant?.sku}
          </Text>,
        ],
        quantity: item?.quantity,
        expiryDate: moment(item?.selectedBatch?.expiryDate).format(
          'DD/MM/YYYY'
        ),
        invoiceNumber: item?.selectedInvoice?.invoiceNumber ?? '-',
        pts: getFormattedAmount(Number(item?.selectedBatch?.listPrice)),
        category:
          item?.selectedBatch.category === 'expired' ? (
            <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
          ) : (
            'Not Expired'
          ),
        cfaType: item.isParent
          ? ''
          : !_.isEmpty(item?.cfaType)
          ? item?.cfaType
          : '-',
        cfaRemarks: item.isParent ? '' : '-',
        categoryExpiry: [
          item?.selectedBatch?.category === 'expired' ? (
            <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
          ) : (
            'Not Expired'
          ),
          <Text style={{ fontSize: 12 }}>
            {moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')}
          </Text>,
        ],
        type: item.isParent ? '' : getReturnType(item?.returnType || ''),
        status: item.isParent ? '' : item?.status,

        isParent: item.isParent,
        childCount: item.childCount,
        isChild: item.isChild,
        isLastChild: item.isLastChild,
        parentIndex: item.parentIndex,
        style: item.style,
        footer: item.comments?.length ? (
          <View>
            <Divider
              style={{
                height: 1,
                backgroundColor: colors.gray.opacity10,
                marginVertical: 2,
              }}
            />
            <Text
              style={{
                ...theme.fontConfig.regular,
                fontSize: 10,
                color: colors.gray.primary,
              }}
            >
              {`CFA Comment: `}
              <Text style={{ color: theme.text.primary }}>
                {item.comments[0].comment}
              </Text>
            </Text>
          </View>
        ) : null,
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
      <ProductDetailsDrawer
        open={openDrawer}
        closeDrawer={() => {
          setOpenDrawer(false);
          setProductId(0);
        }}
        selectedId={productId}
      />
    </View>
  );
};
export default ReturnsDetailsList;
