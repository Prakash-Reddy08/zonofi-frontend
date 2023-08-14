/* eslint-disable-next-line */
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
} from '@zonofi/shared';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  ReturnOrder,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import DownloadButton from '../download-button/download-button';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { Text, TouchableOpacity, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';

export interface ReturnsAllListProps {
  data: ReturnOrder[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number, customerId: string) => void;
}

export const ReturnsAllList: React.FC<ReturnsAllListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const DownloadView = ({
    orderId,
    invoiceIds,
  }: {
    orderId: string;
    invoiceIds?: string[];
  }) => (
    <TouchableOpacity>
      <DownloadButton
        // invoices={invoiceIds.map((x) => ({ id: x, invoiceNumber: '' }))}
        fromTable={true}
        onSubmit={() => {}}
        id={0}
      />
    </TouchableOpacity>
  );

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
  };

  const getRowCellDataMap = (returns: ReturnOrder[]) => {
    return returns.map((item) => {
      return {
        id: item?.id,
        date: !_.isEmpty(item?.documentDate)
          ? moment(item?.documentDate).format('DD/MM/YYYY')
          : '-',
        status: (
          <OrderStatusTags
            orderStatus={getStatus(item?.status)}
            inList={true}
          />
        ),
        returnOrderNo: (
          <View>
            <Text
              style={{
                fontSize: 16,
                color: theme.table.underline,
                ...theme.fontConfig.regular,
                padding: 0,
                margin: 0,
                marginBottom: 5,
                textDecorationLine: 'underline',
              }}
              onPress={() => handleNavigate(item?.id, item?.customerId)}
            >
              {item?.refOrderNumber}
            </Text>
            {!_.isEmpty(item?.importSource) ? (
              <OrderTypeTag type={item?.importSource} category="Return" />
            ) : null}
          </View>
        ),
        erpOrderNumber: item?.erpOrderNumber ?? '-',
        batchCount: item?.skucount,
        importSource: item?.importSource,
        returnAmt: getFormattedAmount(Number(item?.grossTotal)),
        customerName: {
          companyName: !_.isEmpty(item?.createdByName)
            ? item?.createdByName
            : '-',
          profilePic: '',
          status: '',
          onClick: () => {},
        },
        cfaName: {
          companyName: !_.isEmpty(item?.cfaName) ? item?.cfaName : '-',
          profilePic: '',
          status: '',
          onClick: () => {},
          textStyle: {
            textDecoration: 'none',
            color: theme.text.primary,
          },
          textOverflowLimit: 15,
        },
        download: (
          <DownloadView orderId={item?.id?.toString()} invoiceIds={[]} />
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
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
    />
  );
};

export default ReturnsAllList;
