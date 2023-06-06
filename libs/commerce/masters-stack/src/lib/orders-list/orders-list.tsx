import { SVGS } from '@zonofi/commerce-design-system';
import { OrderData } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OrdersListProps {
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

export const OrdersList: React.FC<OrdersListProps> = ({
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
  const getStatus = (val: string) => {
    switch (val) {
      case 'WaitingForCNF':
        return 'Submitted';
      case 'Active':
        return 'active';
      case 'PaymentAuthorized':
        return 'draft';
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      default:
        return val;
    }
  };
  const getTag = (val: string) => {
    return (
      <div
        style={{
          backgroundColor:
            val === 'Active'
              ? colors.mediumJungleGreen.color
              : val === 'Cancelled'
              ? colors.blackCoffee.color
              : val === 'PaymentAuthorized'
              ? colors.jade.color
              : theme.table.tag,
          padding: '4px 8px',
          borderRadius: '4px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            color:
              val === 'Active'
                ? colors.munsellGreen.color
                : val === 'Cancelled'
                ? colors.venetianRed.color
                : val === 'PaymentAuthorized'
                ? colors.white.color
                : colors.manatee.color,
            margin: 0,
            textTransform: 'uppercase',
            fontSize: 12,
            letterSpacing: 1,
            paddingTop: val === 'WaitingForCNF' ? 2 : 0,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {titleTruncate(getStatus(val), 12)}
        </p>
      </div>
    );
  };
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Order No':
          return '6vw';
        case 'PO No.':
          return '9vw';
        case 'Order Date':
          return '6vw';
        case 'Status':
          return '9vw';
        case 'CO No.':
          return '6vw';
        case 'SKU Count':
          return '6vw';
        case 'Ordered Amt':
          return '6vw';
        case 'Invoice No.':
          return '6vw';
        case 'Invoice Amt':
          return '6vw';
        case 'Invoice Qty':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'Order No' ? 10 : 0;
    const sortByList = [
      'Order Date',
      'SKU Count',
      'Ordered Amt',
      'Invoice Amt',
      'Invoice Qty',
    ];
    const numberList = [
      'SKU Count',
      'Ordered Amt',
      'Invoice Amt',
      'Invoice Qty',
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
      id: 'orderNo',
      Header: () => tableHeader('Order No'),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.id}

              {/* {data.fulfillmentLocationCode} */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'poNo',
      Header: () => tableHeader('PO No.'),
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
      id: 'date',
      Header: () => tableHeader('Order Date'),
      accessor: (data: OrderData) => {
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
            {getTag(getStatus(data?.status))}
          </div>
        );
      },
    },
    {
      id: 'coNo',
      Header: () => tableHeader('CO No.'),
      accessor: (data: OrderData) => {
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
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {/* {data.supplierName} */}
              {'-'}
            </p>
          </div>
        );
      },
    },

    {
      id: 'skuCount',
      Header: () => tableHeader('SKU Count'),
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
                ...fontConfig.default.semiBold,
              }}
            >
              {/* View Details */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceNo',
      Header: () => tableHeader('Invoice No.'),
      accessor: (data: OrderData) => {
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
                ...fontConfig.default.semiBold,
              }}
            ></p>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmt',
      Header: () => tableHeader('Invoice Amt'),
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
                ...fontConfig.default.semiBold,
              }}
            ></p>
          </div>
        );
      },
    },
    {
      id: 'invoiceQty',
      Header: () => tableHeader('Invoice Qty'),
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
                ...fontConfig.default.semiBold,
              }}
            ></p>
          </div>
        );
      },
    },
    {
      id: 'cart',
      Header: () => tableHeader(''),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '3vw',
              alignItems: 'center',
            }}
          >
            <Icon
              type={'antdesign'}
              name={'shoppingcart'}
              color={'#4481B4'}
              size={16}
            />
          </div>
        );
      },
    },
    {
      id: 'download',
      Header: () => tableHeader(''),
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '3vw',
              alignItems: 'center',
            }}
          >
            <Icon
              type={'antdesign'}
              name={'download'}
              color={'#4481B4'}
              size={16}
            />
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

export default OrdersList;
