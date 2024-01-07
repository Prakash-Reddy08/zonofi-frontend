/* eslint-disable-next-line */
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  OrderStatusEnum,
  ThemeContext,
} from '@zonofi/shared';
import { ReturnOrder } from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { Text, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { ReturnOrderDownLoadComponent } from '../download-return-order/return-download-component';
import HeaddivisionsTags from '../headdivisions-tags/headdivisions-tags';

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
        createdDate: !_.isEmpty(item?.createdAt)
          ? moment(item?.createdAt).format('DD/MM/YYYY HH:mm:ss')
          : '-',
        date: !_.isEmpty(item?.documentDate)
          ? moment(item?.documentDate).format('DD/MM/YYYY HH:mm:ss')
          : '-',
        status:
          item?.romdUploadStatus === OrderStatusEnum.TEMPLATE_NOT_AVAILABLE
            ? [
                <OrderStatusTags
                  orderStatus={getStatus(item?.romdUploadStatus)}
                  inList={true}
                />,
                <OrderStatusTags
                  orderStatus={getStatus(
                    `TICKET ID: #${item?.freshdeskTicketId}`
                  )}
                  inList={true}
                  outerStyle={{
                    marginTop: 5,
                  }}
                />,
              ]
            : item?.freshdeskTicketId
            ? [
                <OrderStatusTags
                  orderStatus={getStatus(item?.status)}
                  inList={true}
                />,
                <>
                  <OrderStatusTags
                    orderStatus={OrderStatusEnum.TICKET_RESOLVED}
                    inList={true}
                    outerStyle={{
                      marginRight: 5,
                    }}
                  />
                  <OrderStatusTags
                    orderStatus={getStatus(
                      `TICKET ID: #${item?.freshdeskTicketId}`
                    )}
                    inList={true}
                    outerStyle={{
                      marginTop: 5,
                    }}
                  />
                </>,
              ]
            : [
                <OrderStatusTags
                  orderStatus={getStatus(item?.status)}
                  inList={true}
                />,
              ],
        headDivisionName: (
          <HeaddivisionsTags
            headDivisionName={item?.headDivisionName ?? '-'}
            inList={true}
          />
        ),
        returnOrderNo: [
          <Text
            style={{
              color: theme.table.underline,
              ...theme.fontConfig.regular,
              textDecorationLine: 'underline',
            }}
            onPress={() =>
              item?.romdUploadStatus === OrderStatusEnum.TEMPLATE_NOT_AVAILABLE
                ? {}
                : handleNavigate(item?.id, item?.customerId)
            }
          >
            {item?.refOrderNumber ? item?.refOrderNumber : '<Not Available>'}
          </Text>,
          !_.isEmpty(item?.importSource) ? (
            <View
              style={{ marginLeft: -4, marginTop: 5, alignItems: 'flex-start' }}
            >
              <OrderTypeTag
                type={item?.importSource ?? 'manual'}
                category="Return"
                fileDateTime={item?.createdAt}
                showInfo={false}
              />
            </View>
          ) : null,
        ],
        debitNote: item?.customerRefInvoiceNumber ?? '-',
        returnCoNo: item?.erpOrderNumber ?? '-',
        batchCount: item?.skucount,
        importSource: item?.importSource,
        returnAmt: getFormattedAmount(Number(item?.grossTotal)),
        customerName: {
          companyName: !_.isEmpty(item?.customerName)
            ? item?.customerName
            : '-',
          profilePic: '',
          status: '',
          onClick: () => ({}),
        },
        cfaName: {
          companyName: !_.isEmpty(item?.cfaName) ? item?.cfaName : '-',
          profilePic: '',
          status: '',
          onClick: () => ({}),
          textStyle: {
            textDecoration: 'none',
            color: theme.text.primary,
          },
          textOverflowLimit: 40,
        },
        download: (
          <ReturnOrderDownLoadComponent
            status={getStatus(item?.status)}
            batchCount={item?.skucount}
            returnOrderId={String(item?.id)}
            customerId={item?.customerId}
            fileName={String(item?.refOrderNumber)}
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
      minHeight={'75vh'}
      maxHeight={'75vh'}
    />
  );
};

export default ReturnsAllList;
