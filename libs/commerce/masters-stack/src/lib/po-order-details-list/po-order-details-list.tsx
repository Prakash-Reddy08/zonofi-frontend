import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  colors,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { POLines } from '@zonofi/seller-rtk-store';
export interface PoOrderDetailsListProps {
  data: POLines[];
}

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  // handleSortBy,
  // sortByOrderValue,
  // setSortByOrderValue,
  // sortByOrderDate,
  // setSortByOrderDate,
  // transactionType,
  // orderList,

  // inviteId,
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'SKU Code':
          return '9vw';
        case 'Co No.':
          return '6vw';
        case 'Product Title':
          return '9vw';
        case 'Order No.':
          return '6vw';
        case 'Status':
          return '9vw';
        case 'PTS':
          return '6vw';
        case 'Ordered Qty':
          return '6vw';
        case 'Ordered Amt':
          return '6vw';
        case 'Tax':
          return '6vw';
        case 'Order Saving':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'SKU Code' ? 10 : 0;
    const sortByList = [
      'PTS',
      'Ordered Qty',
      'Ordered Amt',
      'Tax',
      'Order Saving',
    ];
    const numberList = [
      'PTS',
      'Ordered Qty',
      'Ordered Amt',
      'Tax',
      'Order Saving',
    ];
    const justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          alignItems:'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            display: 'flex',
            flexDirection: 'row',
            alignItems:'flex-start',
            justifyContent: justifyContent,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img src={SVGS.SortIcon} style={{ marginLeft: 10,marginTop:5 }} />
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'sku',
      Header: () => tableHeader('SKU Code'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.table.underline,
                textDecoration: 'underline',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.sku}
            </p>
          </div>
        );
      },
    },
    {
      id: 'coNo',
      Header: () => tableHeader('Co No.'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {'-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.product?.name ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderNo',
      Header: () => tableHeader('Order No.'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.table.underline,
                textDecoration: 'underline',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.orderId ?? ''}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.status ? (
                <OrderStatusTags orderStatus={data?.status} inList={true} />
              ) : (
                '-'
              )}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
              marginLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginLeft: 10,
              }}
            >
              {data?.proratedUnitPriceWithTax
                ? `₹ ${(Number(data?.proratedUnitPriceWithTax) / 100).toFixed(2)}`
                : '₹ 0.00'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.quantity}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedAmt',
      Header: () => tableHeader('Ordered Amt'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.proratedLinePriceWithTax
                ? `₹ ${(
                  Number(data?.proratedLinePriceWithTax) / 100 ?? 0
                ).toFixed(2)}`
                : '₹ 0.00'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.taxAmount
                ? `₹ ${(Number(data?.taxAmount) / 100).toFixed(2)}`
                : '₹ 0.00'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderSaving',
      Header: () => tableHeader('Order Saving'),
      accessor: (data: POLines) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.discount
                ? `₹ ${(Number(data?.discount) / 100).toFixed(2)}`
                : '₹ 0.00'}
            </p>
          </div>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={false}
        navigation={() => { }}
        padding={5}
        rowBorder={true}
      />
    </View>
  );
};

export default PoOrderDetailsList;
