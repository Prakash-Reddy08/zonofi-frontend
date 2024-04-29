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
            marginLeft: 3,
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
          ['DRAFT', 'SUBMITTED', 'IN_REVIEW'].includes(status || '')
            ? [item?.selectedBatch?.batchCode]
            : [
                item?.selectedBatch?.batchCode,
                getLineStatus(item?.status || ''),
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
        returnCoNo: item?.erpOrderNumber ? item?.erpOrderNumber : '-',
        creditNoteAmount: item?.returnOrderCreditNote?.creditNoteAmount
          ? getFormattedAmount(
              Number(item?.returnOrderCreditNote?.creditNoteAmount)
            )
          : '-',
        creditNoteDate: item?.returnOrderCreditNote?.creditNoteDate
          ? moment(item?.returnOrderCreditNote?.creditNoteDate).format(
              'DD/MM/YYYY'
            )
          : '-',
        creditNoteNumber: item?.returnOrderCreditNote?.creditNoteNumber
          ? item?.returnOrderCreditNote?.creditNoteNumber
          : '-',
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
          item?.selectedBatch.category === 'Expired' ? (
            <Text style={{ color: theme.status.danger }}>{'Expired'}</Text>
          ) : (
            'Not Expired'
          )
        ) : (
          '-'
        ),
        cfaRemarks:
          item?.comments?.length === 0
            ? {
                title: '-',
                text: '-',
                color: 'inherit',
                image: '',
                bgColor: 'inherit',
              }
            : {
                title: item?.comments
                  ? item?.comments?.length !== 0
                    ? item?.comments[0]?.comment
                    : ''
                  : '',
                text: item?.comments
                  ? item?.comments?.length !== 0
                    ? item?.comments[0]?.comment.substring(0, 20) + '...'
                    : ''
                  : '',
                color: 'inherit',
                image: '',
                bgColor: 'inherit',
                width: '100%',
                justifyContent: 'flex-start',
                showImage: false,
                textFontSize: 'inherit',
              },

        // item?.comments?.length ? (
        //   <Text numberOfLines={2}>{item?.comments[0]?.comment}</Text>
        // ) : (
        //   <Text>-</Text>
        // ),
        categoryExpiry: [
          item?.productVariant.id ? (
            item?.selectedBatch?.category === 'Expired' ||
            item?.selectedBatch?.category === 'E' ? (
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
        status: ['DRAFT', 'SUBMITTED'].includes(status || '')
          ? '-'
          : ['IN_REVIEW'].includes(status || '') &&
            item?.selectedBatch?.id === ''
          ? '-'
          : getLineStatus(item?.status || ''),
        isParent: item.isParent,
        childCount: item.childCount,
        isChild: item.isChild,
        isLastChild: item.isLastChild,
        parentIndex: item.parentIndex,
        style: getReturnRowStyle(item),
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
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh' }}
    >
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
        minHeight={'72vh'}
        maxHeight={'72vh'}
        TableStyles={{
          borderCollapse: 'collapse',
        }}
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
