import {
  CreateOrderResponse,
  DiscountType,
  useGetLoggedInUserType,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { OrderTypeTag, DetailsSummaryWrapper } from '@zonofi/commerce-common';
import _, { isFinite } from 'lodash';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import { OrderDetailsItem } from '../orders-details-item';

/* eslint-disable-next-line */
export interface OrderDetailsSummaryProps {
  summary?: CreateOrderResponse;
  isCfaView: boolean;
  onDownload?: () => void;
  showCreditLimit?: boolean;
  creditLimit?: string;
  handleApplyDiscount?: (data: HandleDiscountPayload) => void;
  orderValue?: number;
  updatePOFileAPI?: any;
  updatePOFileAPIResponse: any;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string | JSX.Element;
  color?: string;
  underline?: boolean;
  size?: number;
  bold?: boolean;
}

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  summary,
  isCfaView,
  onDownload,
  showCreditLimit,
  creditLimit,
  handleApplyDiscount,
  updatePOFileAPI,
  updatePOFileAPIResponse,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();

  const orderedUserTypeLookup: { [key: string]: string } = {
    C: 'Customer',
    CFA: 'CFA',
    Sales: 'Sales',
  };

  const upperSection: SummaryItem[] = [
    {
      id: 'poNumber',
      header: 'PO Number',
      value:
        (!_.isUndefined(summary?.poFile) && !_.isEmpty(summary?.poFile)
          ? summary?.poFile.poNumber
          : '-') ?? '-',
      color: '#4481B4',
      underline: !_.isUndefined(summary?.poFile) && !_.isEmpty(summary?.poFile),
      size: 1,
    },
    {
      id: 'orderDate',
      header: 'Order Date',
      value: summary?.documentDate
        ? moment(summary?.documentDate).format('DD/MM/YYYY')
        : '-',
    },
    // {
    //   id: 'orderVia',
    //   header: 'Import Source',
    //   value: summary?.poFile?.importSource ?? '-',
    // },
    {
      id: 'skuCount',
      header: 'SKU Count',
      value: summary?.skucount?.toString() ?? '-',
    },
    ...(showCreditLimit
      ? [
          {
            id: 'creditLimit',
            header: 'Credit Limit',
            value: creditLimit ?? '0',
            bold: true,
          },
        ]
      : []),
    {
      id: 'distributor',
      header: 'Distributor',
      value: summary?.distributorFirmName || summary?.distributorName || '-',
    },
    {
      id: 'orderedBy',
      header: 'Ordered By',
      value: `${titleTruncate(summary?.createdByName || '', 20)}\n(${
        orderedUserTypeLookup[summary?.userType || ''] || '-'
      })`,
      color: '#4481B4',
      underline: true,
    },
    {
      id: 'cfaName',
      header: 'CFA Name',
      value: summary?.cfaName ?? '-',
      color: '#4481B4',
      underline: true,
      size: 2,
    },
  ];

  const lowerSection: SummaryItem[] = [
    {
      id: 'totalOrderValue',
      header: 'Total Order Value',
      value: getFormattedAmount(
        Number(summary?.subTotal) + Number(summary?.discount)
      ),
      bold: true,
    },
    {
      id: 'schemeSavings',
      header: '(-) Scheme Savings',
      value: getFormattedAmount(Number(summary?.discount)),
      color: '#4F9E52',
      bold: true,
    },
    {
      id: 'grossOrderValue',
      header: '(=) Gross Order Value',
      value: getFormattedAmount(Number(summary?.subTotal)),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.taxAmount)),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header: '(=) Net Order Value',
      value: getFormattedAmount(Number(summary?.subTotalWithTax)),
      bold: true,
    },
    {
      id: 'invoicedItems',
      header: 'Invoiced Items',
      value: `${
        isFinite(Number(summary?.invoiceSummary?.invoicedItem))
          ? summary?.invoiceSummary?.invoicedItem
          : 0
      } Of ${isFinite(Number(summary?.skucount)) ? summary?.skucount : 0}`,
      bold: true,
    },
    {
      id: 'invoicedAmt',
      header: 'Invoiced Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
  ];
  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'MAPPED':
      case 'MAPPING':
        return 'DRAFT';
      default:
        return status;
    }
  };
  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    return _.isString(item.value) ? (
      <View
        key={item?.id}
        style={[
          item.id === 'netOrderValue' && {
            borderRightWidth: 1,
            borderRightColor: theme.table.highlight,
          },
        ]}
      >
        {item.id === 'orderVia' ? (
          <OrderDetailsItem
            heading={item.header}
            list={
              item.value === '-' ? (
                <Text>-</Text>
              ) : (
                <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
                  <OrderTypeTag
                    type={item.value}
                    category="Order"
                    fileDateTime={summary?.documentDate}
                    downloadFile={onDownload}
                  />
                </View>
              )
            }
            padding={false}
            headingFont={theme.fontConfig.bold}
          />
        ) : (
          <OrderDetailsItem
            heading={item.header}
            value={item.value}
            padding={false}
            headingFont={theme.fontConfig.bold}
            underline={item.underline}
            textColor={item.color}
            valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
            orderLevelDiscountData={{
              orderValue: Number(summary?.total),
              enableDiscount: () => {
                if (loggedInUserType === 'distributor') {
                  return false;
                }
                if (
                  summary?.status &&
                  [
                    OrderStatusEnum.ADDING_ITEMS,
                    'Submitted',
                    OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                  ].includes(summary?.status)
                ) {
                  return true;
                } else {
                  return false;
                }
              },
              handleApplyDiscount: (payload: HandleDiscountPayload) =>
                handleApplyDiscount && handleApplyDiscount(payload),
            }}
            showPOEdit={
              summary?.status
                ? [
                    OrderStatusEnum.DRAFT,
                    OrderStatusEnum.ADDING_ITEMS,
                    OrderStatusEnum.SUBMITTED,
                  ].includes(getStatus(summary?.status) as any)
                : false
            }
            poFileId={summary?.poFile?.id}
            updatePOFileAPI={updatePOFileAPI}
            updatePOFileAPIResponse={updatePOFileAPIResponse}
          />
        )}
      </View>
    ) : (
      <View />
    );
  };

  return (
    <DetailsSummaryWrapper
      data={{
        upper: upperSection?.filter((x) =>
          loggedInUserType === 'distributor' ? x.id !== 'distributor' : x
        ),
        middle: [],
        lower: lowerSection,
      }}
      displayItem={displayData}
      divider={{ level1: true, level2: false }}
      containerWidth={loggedInUserType === 'distributor' ? 200 : 176}
    />
  );
};

export default OrderDetailsSummary;
