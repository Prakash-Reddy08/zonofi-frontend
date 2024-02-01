import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  PoFile,
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  getFormattedAmount,
  ThemeContext,
  OrderStatusTags,
} from '@zonofi/shared';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import DownloadButton from '../download-button/download-button';
import { downloadPOorder } from './download-po-order';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
  data: PoFile[];
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: string, customerId: string) => void;
}

export const PoOrdersList: React.FC<PoOrdersListProps> = ({
  navigate,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const DownloadView = ({
    poFileId,
    invoices,
  }: {
    poFileId: string;
    invoices: {
      id: string;
      invoiceNumber: string;
    }[];
  }) => (
    <TouchableOpacity>
      <DownloadButton
        invoices={invoices}
        fromTable={true}
        onSubmit={() => {
          downloadPOorder({
            workspaceId: selectedPrincipal?.sellerId,
            poFileId,
          });
        }}
        id={0}
      />
    </TouchableOpacity>
  );

  const getRowCellDataMap = (orders: PoFile[]) => {
    return orders.map((item) => {
      let itemNumber = item.number;
      if (!itemNumber) {
        if (item.importSource === 'upload' || item.importSource === 'e-mail') {
          itemNumber = '<not available>';
        } else {
          itemNumber = '<manual order>';
        }
      }

      return {
        poNo: (
          <View>
            <Text
              style={{
                color: theme.table.underline,
                ...theme.fontConfig.regular,
                padding: 0,
                margin: 0,
                marginBottom: 3,
                textDecorationLine: 'underline',
              }}
              onPress={() => handleNavigate(item.id, item?.customerId)}
            >
              {itemNumber}
            </Text>
            <OrderTypeTag
              type={item.importSource}
              category="Order"
              showInfo={false}
            />
          </View>
        ),
        orderDate: moment(item.uploadedDate).format('DD/MM/YYYY HH:mm:ss'),
        skuCount: item.skuCount,
        customerName: {
          companyName: item?.customerName,
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        orderedValue: getFormattedAmount(Math.round(Number(item.totalWithTax))),
        orderedBy: item?.createdBy,
        discount: getFormattedAmount(Number(item.discount)),
        invoicedAmount: getFormattedAmount(Number(item.invoice?.totalAmount)),
        invoicedQty: item?.invoice?.totalQty,
        invoicedValue: getFormattedAmount(Number(item.invoice?.totalAmount)),
        invoicedItems: item?.invoice?.totalItems,
        status: (
          <OrderStatusTags
            orderStatus={getStatus(
              item.orderState === 'MAPPED' || item.orderState === 'MAPPING'
                ? 'DRAFT'
                : item.orderState ?? ''
            )}
            inList={true}
          />
        ),
        download: (
          <DownloadView
            poFileId={item?.id?.toString()}
            invoices={
              item?.invoice?.invoices?.map((curInvoice) => ({
                id: curInvoice.invoiceId,
                invoiceNumber: curInvoice.invoiceNumber,
              })) ?? []
            }
          />
        ),
      };
    });
  };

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
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};

export default PoOrdersList;
