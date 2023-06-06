import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import { OrderData } from '@zonofi/seller-rtk-store';
import {
  colors,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import moment from 'moment';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface PoOrderDetailsListProps {
  handleSortBy: (value: string, type: string) => void;
  sortByOrderValue: string;
  setSortByOrderValue: (value: string) => void;
  sortByOrderDate: string;
  setSortByOrderDate: (value: string) => void;
  transactionType?: string;
  orderList?: OrderData[];
  navigate: (path?: string) => void;
  inviteId: string;
}

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  handleSortBy,
  sortByOrderValue,
  setSortByOrderValue,
  sortByOrderDate,
  setSortByOrderDate,
  transactionType,
  orderList,
  navigate,
  inviteId,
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
    let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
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
      accessor: (data: OrderData) => {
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
              {data.orderMetaData.erpOrderNumber ??
                data.orderMetaData.refOrderNumber}
              {/* {titleTruncate(data.fulfillmentAddress, 25)} */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'coNo',
      Header: () => tableHeader('Co No.'),
      accessor: (data: OrderData) => {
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
              {/* View Details */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: OrderData) => {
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
              {moment(data?.documentDate).format('DD MMM, YYYY')}
              {/* {data.GSTNumber} */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderNo',
      Header: () => tableHeader('Order No.'),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '6vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {/* {data.postalCode} */}
              {data?.orderLine?.length}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: OrderData) => {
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
              {/* {data.postalCode} */}
              {data?.orderLine?.length}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: OrderData) => {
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
              {/* View Details */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: OrderData) => {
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
              {/* View Details */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedAmt',
      Header: () => tableHeader('Ordered Amt'),
      accessor: (data: OrderData) => {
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
            ></p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax'),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '9vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            ></p>
          </div>
        );
      },
    },
    {
      id: 'orderSaving',
      Header: () => tableHeader('Order Saving'),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
              width: '9vw',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            ></p>
          </div>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <ReactTable
        columns={columns}
        data={orderList ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
        rowBorder={true}
      />
    </View>
  );
};

export default PoOrderDetailsList;
