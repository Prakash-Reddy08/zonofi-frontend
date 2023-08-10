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
import { View, Text, StyleSheet, Image } from 'react-native';
import { ReturnOrderLine } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import _ from 'lodash';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';

/* eslint-disable-next-line */
export interface ReturnsDetailsListProps {
  data: ReturnOrderLine[];
  isEdit: boolean;
  setIsOpen: (state: boolean) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const ReturnsDetailsList: React.FC<ReturnsDetailsListProps> = ({
  data,
  setIsOpen,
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

  const getRowCellDataMap = (returns: ReturnOrderLine[]) => {
    return returns.map((item) => {
      return {
        batchNumber: isEdit ? (
          {
            list: [{ id: item?.batchId, mainText: item?.batchNumber }],
          }
        ) : (
          <View style={styles.textWrapper}>
            {item?.batchNumber ?? '-'}
            {/* <ReturnTooltipTag tagType={item?.status?.toUpperCase()} /> */}
          </View>
        ),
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
        quantity: isEdit
          ? { default: item?.quantity, handleChange: () => {} }
          : item?.quantity,
        expiryDate: '-',
        invoiceNumber: item?.invoiceLineSummary?.invoiceLines?.[0]?.invoiceNumber ?? '-',
        pts: getFormattedAmount(Number(item?.unitPrice)),
        category: (
          <Text
            style={{
              color:
                item?.category?.toLowerCase() === 'expired'
                  ? theme.status.danger
                  : theme.status.default,
            }}
          >
            {item?.category?.toUpperCase()}
          </Text>
        ),
        cfaType: !_.isEmpty(item?.cfaType) ? item?.cfaType : '-',
        cfaRemarks: '-',
        categoryExpiry: [
          item?.category === 'expired' ? (
            <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
          ) : (
            'Not Expired'
          ),
          <Text style={{ fontSize: 12 }}>
            {moment(item?.expiryDate).format('DD/MM/YYYY')}
          </Text>,
        ],
        status: isEdit
          ? {
              list: [
                {
                  id: '1',
                  mainText: 'Accept',
                  icon: (
                    <Image
                      source={{ uri: SVGS.AcceptTick, height: 12, width: 12 }}
                    />
                  ),
                  textStyle: {
                    ...theme.fontConfig.bold,
                    fontSize: 10,
                    color: theme.status.success,
                    lineHeight: 16,
                  },
                },
                {
                  id: '2',
                  mainText: 'Reject',
                  icon: (
                    <Image
                      source={{ uri: SVGS.RejectCross, height: 12, width: 12 }}
                    />
                  ),
                  textStyle: {
                    ...theme.fontConfig.bold,
                    fontSize: 10,
                    color: theme.status.danger,
                    lineHeight: 16,
                  },
                },
              ],
              disable: true,
            }
          : '-',
        type: isEdit
          ? {
              list:
                item?.category === 'expired'
                  ? Object.keys(ExpiredReturnType).map((x, i) => {
                      return {
                        id: i,
                        mainText: x.replace(/([a-z])([A-Z])/g, '$1 $2'),
                      };
                    })
                  : Object.keys(NotExpiredReturnType).map((x, i) => {
                      return {
                        id: i,
                        mainText: x.replace(/([a-z])([A-Z])/g, '$1 $2'),
                      };
                    }),
            }
          : '-',
        actions: (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
              source={{ uri: SVGS.Comment, height: 16, width: 16 }}
              style={{ marginHorizontal: 3 }}
            />
            <Image
              source={{ uri: SVGS.AddCircle, height: 16, width: 16 }}
              style={{ marginHorizontal: 3 }}
            />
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
const styles = StyleSheet.create({
  textWrapper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
});
export default ReturnsDetailsList;
