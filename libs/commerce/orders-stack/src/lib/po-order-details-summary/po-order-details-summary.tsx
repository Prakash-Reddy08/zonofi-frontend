import React, { useContext, useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Text, View } from 'react-native';
import {
  DiscountType,
  PoDetailsSummaryData,
  useGetLoggedInUserType,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _, { isFinite } from 'lodash';
import { DetailsSummaryWrapper, OrderTypeTag } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import { OrderDetailsItem } from '../orders-details-item';

export interface PoOrderDetailsSummaryProps {
  summary: PoDetailsSummaryData;
  onDownload?: () => void;
  handleApplyDiscount?: (data: HandleDiscountPayload) => void;
  updatePOFileAPI: any;
  updatePOFileAPIResponse: any;
}

interface SummaryItem {
  id: string;
  header: string;
  value: string | JSX.Element;
  color?: string;
  underline?: boolean;
  bold?: boolean;
}

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}

export const PoOrderDetailsSummary: React.FC<PoOrderDetailsSummaryProps> = ({
  summary,
  onDownload,
  handleApplyDiscount,
  updatePOFileAPI,
  updatePOFileAPIResponse,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const renderStatus = (status: string) => {
    if (status === 'MAPPED' || status === 'MAPPING') {
      return 'MAPPED';
    } else {
      return status;
    }
  };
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
  const totalOrderValue =
    Number(summary?.totalWithTax) -
    Number(summary?.tax) +
    Number(summary?.discount);
  const grossOrderValue = totalOrderValue - Number(summary?.discount);

  const summaryLine1: SummaryItem[] = [
    {
      id: 'orderDate',
      header: 'Order Date',
      value: summary?.uploadedDate
        ? moment(summary?.uploadedDate).format('DD/MM/YYYY')
        : '-',
    },
    {
      id: 'poNumber',
      header: 'PO Number',
      value:
        (!_.isUndefined(summary?.poNumber) ? summary?.poNumber : '-') ?? '-',
    },
    {
      id: 'skuCount',
      header: 'SKU Count',
      value: summary?.skuCount?.toString() ?? '-',
    },
    // {
    //   id: 'orderVia',
    //   header: 'Import Source',
    //   value: summary?.importSource ?? '-',
    // },
    {
      id: 'orderedBy',
      header: 'Ordered By',
      value: summary?.orderedBy
        ? `${summary?.orderedBy} (${summary?.userType})`
        : '-',
      color: '#4481B4',
      underline: true,
    },
  ];

  const summaryLine2: SummaryItem[] = [
    {
      id: 'totalOrderValue',
      header: 'Total Order Value',
      value: getFormattedAmount(Number(totalOrderValue.toFixed(2))),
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
      value: getFormattedAmount(grossOrderValue),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.tax)),
      bold: true,
    },
    {
      id: 'netOrderValue',
      header: '(=) Net Order Value',
      value: getFormattedAmount(grossOrderValue + Number(summary?.tax)),
      bold: true,
    },
  ];

  const summaryLine3: SummaryItem[] = [
    {
      id: 'totalInvoicedValue',
      header: 'Total Invoiced Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
    {
      id: 'schemeSavings',
      header: '(-) Scheme Savings',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.discount)),
      color: '#4F9E52',
      bold: true,
    },
    {
      id: 'grossInvoicedValue',
      header: '(=) Gross Invoiced Value',
      value: getFormattedAmount(
        Number(summary?.invoiceSummary?.totalAmount) -
          Number(
            isFinite(Number(summary?.invoiceSummary?.discount))
              ? summary?.invoiceSummary?.discount
              : 0
          )
      ),
      bold: true,
    },
    {
      id: 'tax',
      header: '(+) Tax',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.taxAmount)),
      bold: true,
    },
    {
      id: 'netInoiceValue',
      header: '(=) Net Invoice Value',
      value: getFormattedAmount(Number(summary?.invoiceSummary?.totalAmount)),
      bold: true,
    },
    {
      id: 'invoicedQty',
      header: 'Invoiced Qty',
      value: isFinite(Number(summary?.invoiceSummary?.totalQty))
        ? summary?.invoiceSummary?.totalQty.toLocaleString()
        : '0',
      bold: true,
    },
  ];

  const loggedInUserType = useGetLoggedInUserType();

  const displayData = (item: SummaryItem) => {
    const bold = item.bold ?? false;
    return _.isString(item.value) ? (
      <View>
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
                    fileDateTime={summary?.uploadedDate}
                    downloadFile={onDownload}
                  />
                </View>
              )
            }
            padding={true}
            headingFont={theme.fontConfig.bold}
          />
        ) : (
          <OrderDetailsItem
            heading={item.header}
            value={item.value}
            padding={true}
            headingFont={theme.fontConfig.bold}
            underline={item.underline}
            textColor={item.color}
            orderLevelDiscountData={{
              orderValue: Number(summary?.totalWithTax),

              enableDiscount: () => {
                if (loggedInUserType === 'distributor') {
                  return false;
                }
                if (
                  summary?.orderStatus &&
                  [
                    OrderStatusEnum.ADDING_ITEMS,
                    'Submitted',
                    OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                  ].includes(summary?.orderStatus)
                ) {
                  return true;
                } else {
                  return false;
                }
              },
              handleApplyDiscount: (payload: HandleDiscountPayload) =>
                handleApplyDiscount && handleApplyDiscount(payload),
            }}
            valueFont={bold ? theme.fontConfig.bold : theme.fontConfig.regular}
            poFileId={summary?.poFileId}
            updatePOFileAPI={updatePOFileAPI}
            updatePOFileAPIResponse={updatePOFileAPIResponse}
            showPOEdit={
              summary?.orderStatus
                ? [
                    OrderStatusEnum.DRAFT,
                    OrderStatusEnum.ADDING_ITEMS,
                    OrderStatusEnum.SUBMITTED,
                    OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
                    OrderStatusEnum.ORDER_SUBMITTED,
                  ].includes(getStatus(summary?.orderStatus) as any)
                : false
            }
          />
        )}
      </View>
    ) : (
      <View />
    );
  };

  const summaryWrapperData = useMemo(() => {
    if (
      summary?.orderStatus === OrderStatusEnum.ADDING_ITEMS ||
      summary?.orderStatus === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ||
      summary?.orderStatus === OrderStatusEnum.APPROVED
    ) {
      return {
        upper: summaryLine1,
        middle: [],
        lower: summaryLine2,
      };
    }
    return {
      upper: summaryLine1,
      middle: summaryLine2,
      lower: summaryLine3,
    };
  }, [summary]);

  return (
    <DetailsSummaryWrapper
      data={summaryWrapperData}
      displayItem={displayData}
      divider={{ level1: true, level2: false }}
    />
  );
};

export default PoOrderDetailsSummary;
