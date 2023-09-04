import React, { useContext, useState } from 'react';
import { SVGS } from '../../../../design-system/src/lib/assets';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  ReturnOrderLineStatusEnum,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import { View, Text, Image } from 'react-native';
import { CreateReturnData } from '@zonofi/seller-rtk-store';
import {
  getReturnRowStyle,
  getReturnType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import _ from 'lodash';
import moment from 'moment';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';
import { Divider } from 'react-native-paper';
import HeaddivisionsTags from '../headdivisions-tags/headdivisions-tags';

/* eslint-disable-next-line */
export interface ReturnsDetailsListProps {
  data: CreateReturnData[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (id: number) => void;
  isCfa?: boolean;
  isPrincipal?: boolean;
  status?: string;
}

export const ReturnsDetailsList: React.FC<ReturnsDetailsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  isCfa = false,
  isPrincipal = false,
  status,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openDrawer, setOpenDrawer] = useState(false);
  const [productId, setProductId] = useState(0);

  const getLineStatus = (status: string) => {
    let text = isCfa ? '-' : '',
      color = theme.text.primary,
      image = null;
    switch (status) {
      case ReturnOrderLineStatusEnum.Accepted:
        text = 'Accepted';
        color = theme.status.success;
        image = SVGS.AcceptTick;
        break;
      case ReturnOrderLineStatusEnum.Rejected:
        text = 'Rejected';
        color = theme.status.danger;
        image = SVGS.RejectCross;
        break;
      default:
        break;
    }
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {!_.isNull(image) ? (
          <Image source={{ uri: image, height: 12, width: 12 }} />
        ) : null}
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 10,
            color: color,
            lineHeight: 16,
          }}
        >
          {text}
        </Text>
      </View>
    );
  };

  const getRowCellDataMap = (returns: CreateReturnData[]) => {
    return returns.map((item) => {
      return {
        batchNumber:
          isCfa ||
          isPrincipal ||
          ['DRAFT', 'SUBMITTED'].includes(status || '') ||
          item.isParent
            ? [
                item?.selectedBatch?.batchCode,
                item?.selectedBatch?.id !== ''
                  ? getLineStatus(item?.status || '')
                  : '',
              ]
            : [
                item?.selectedBatch?.batchCode,
                item?.selectedBatch?.id !== ''
                  ? getLineStatus(item?.status || '')
                  : '',
              ],
        title: [
          item?.productVariant?.name ?? '-',
          <Text
            style={{
              fontSize: 14,
              color: theme.table.underline,
              ...theme.fontConfig.regular,
              padding: 0,
              margin: 0,
              marginBottom: 3,
              // textDecorationLine: 'underline',
            }}
            // onPress={() => {
            //   setProductId(item?.productVariant?.id || 0);
            //   setOpenDrawer(true);
            // }}
          >
            {item?.productVariant.id ? item?.productVariant?.sku : ''}
          </Text>,
        ],
        quantity: item?.productVariant.id ? item?.quantity : '-',
        expiryDate:
          item?.productVariant.id && item?.selectedBatch?.expiryDate
            ? moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')
            : '-',
        invoiceNumber: item?.productVariant.id
          ? item?.selectedInvoice?.invoiceNumber
          : '-',
        pts:
          item?.productVariant.id && item?.selectedBatch?.listPrice
            ? getFormattedAmount(Number(item?.selectedBatch?.listPrice))
            : '-',
        category: item?.productVariant.id ? (
          item?.selectedBatch.category === 'expired' ? (
            <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
          ) : (
            'Not Expired'
          )
        ) : (
          '-'
        ),
        cfaRemarks: item?.productVariant.id
          ? item?.comments?.length
            ? item?.comments[0]?.comment
            : '-'
          : '-',
        categoryExpiry: [
          item?.productVariant.id ? (
            item?.selectedBatch?.category === 'expired' ? (
              <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
            ) : (
              'Not Expired'
            )
          ) : (
            '-'
          ),
          item?.productVariant.id ? (
            <Text style={{ fontSize: 12 }}>
              {moment(item?.selectedBatch?.expiryDate).format('DD/MM/YYYY')}
            </Text>
          ) : (
            ''
          ),
        ],
        type: item?.productVariant.id
          ? !['DRAFT', 'SUBMITTED'].includes(status || '')
            ? getReturnType(item?.returnType || '')
            : '-'
          : '-',
        status: item?.productVariant.id
          ? !['DRAFT', 'SUBMITTED'].includes(status || '')
            ? getLineStatus(item?.status || '')
            : '-'
          : '-',
        isParent: item.isParent,
        childCount: item.childCount,
        isChild: item.isChild,
        isLastChild: item.isLastChild,
        parentIndex: item.parentIndex,
        style: getReturnRowStyle(item),
        footer:
          isCfa && item.comments?.length ? (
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
