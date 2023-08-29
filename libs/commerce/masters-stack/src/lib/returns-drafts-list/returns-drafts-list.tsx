/* eslint-disable-next-line */
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
} from '@zonofi/shared';
import { ReturnOrder } from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { Text } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { ReturnOrderDownLoadComponent } from '../download-return-order/return-download-component';
import HeaddivisionsTags from '../headdivisions-tags/headdivisions-tags';

export interface ReturnsDraftsListProps {
  data: ReturnOrder[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number, customerId: string) => void;
}

export const ReturnsDraftsList: React.FC<ReturnsDraftsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
        date: item?.documentDate
          ? moment(item?.documentDate).format('DD/MM/YYYY')
          : '-',
        status: (
          <OrderStatusTags
            orderStatus={getStatus(item?.status)}
            inList={true}
          />
        ),
        returnOrderNo: [
          <Text
            style={{
              fontSize: 16,
              color: theme.table.underline,
              ...theme.fontConfig.regular,
              padding: 0,
              margin: 0,
              marginBottom: 3,
              textDecorationLine: 'underline',
            }}
            onPress={() => handleNavigate(item?.id, item?.customerId)}
          >
            {item?.refOrderNumber ? item?.refOrderNumber : '<Not Available>'}
          </Text>,
          !_.isEmpty(item?.importSource) ? (
            <OrderTypeTag type={item?.importSource ?? "manual"} category="Return" showInfo={false} />
          ) : null,
          //  item?.templateNotFound && <ReturnTooltipTag tagType={'TEMPLATE NOT FOUND'} />,
          // item?.ticketCreated && <ReturnTooltipTag tagType={'TICKET CREATED'} />
        ],
        erpOrderNumber: item?.erpOrderNumber,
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
          companyName: !_.isEmpty(item?.customerName) ? item?.customerName : '-',
          profilePic: '',
          status: '',
          onClick: () => {},
        },
        download: (
          <ReturnOrderDownLoadComponent
            returnOrderId={String(item?.id)}
            customerId={item?.customerId}
            fileName={String(item?.refOrderNumber)}
          />
        ),
        headDivisionName: (
          <HeaddivisionsTags
            headDivisionName={item?.headDivisionName ?? '-'}
            inList={true}
          />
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

export default ReturnsDraftsList;
