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
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OrderDetailsListProps {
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

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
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
        case 'Product Title':
          return '9vw';
        case 'PTS':
          return '6vw';
        case 'Ordered Qty':
          return '6vw';
        case 'Invoiced Items':
          return '9vw';
        case 'Ordered Amt':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'SKU Code' ? 10 : 0;
    const sortByList = ['PTS', 'Ordered Qty', 'Invoiced Items', 'Ordered Amt'];
    const numberList = ['PTS', 'Ordered Qty', 'Invoiced Items', 'Ordered Amt'];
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
      id: 'invoicedItems',
      Header: () => tableHeader('Invoiced Items'),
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

export default OrderDetailsList;
