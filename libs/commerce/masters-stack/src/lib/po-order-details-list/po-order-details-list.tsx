import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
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
  // handleSortBy: (value: string, type: string) => void;
  // sortByOrderValue: string;
  // setSortByOrderValue: (value: string) => void;
  // sortByOrderDate: string;
  // setSortByOrderDate: (value: string) => void;
  // transactionType?: string;
  // orderList?: any[];
  navigate: (path?: string) => void;
  // inviteId: string;
}

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  // handleSortBy,
  // sortByOrderValue,
  // setSortByOrderValue,
  // sortByOrderDate,
  // setSortByOrderDate,
  // transactionType,
  // orderList,
  navigate,
  // inviteId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const orderList: any = [
    {
      id: 1,
      skuCode: 'TNQ9Y6M2NK',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'SUBMITTED',
      orderSaving: '₹ 56.34',
    },
    {
      id: 2,
      skuCode: 'WHW2WE6HD8',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'Product Not Found',
      orderSaving: '₹ 56.34',
    },
    {
      id: 3,
      skuCode: 'TNQ9Y6M2NA',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'ACKNOWLEDGED…',
      orderSaving: '₹ 56.34',
    },
    {
      id: 4,
      skuCode: 'TNQ9Y6M2NB',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'REJECTED BY CFA',
      orderSaving: '₹ 56.34',
    },
    {
      id: 5,
      skuCode: 'TNQ9Y6M2NC',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'WAITING FOR CONFIRMATION',
      orderSaving: '₹ 56.34',
    },
    {
      id: 6,
      skuCode: 'TNQ9Y6M2NR',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'CONFIRMED',
      orderSaving: '₹ 56.34',
    },
    {
      id: 7,
      skuCode: 'TNQ9Y6M2NJ',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'BILLED',
      orderSaving: '₹ 56.34',
    },
    {
      id: 8,
      skuCode: 'TNQ9Y6M2NM',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'CONFIRMED',
      orderSaving: '₹ 56.34',
    },
    {
      id: 9,
      skuCode: 'TNQ9Y6M2ND',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'CONFIRMED',
      orderSaving: '₹ 56.34',
    },
    {
      id: 10,
      skuCode: 'TNQ9Y6M2NM',
      orderQty: 25,
      title: 'Syringes',
      orderAmt: '₹ 20,854.00',
      tax: '₹ 56.34',
      pts: '₹ 275.00',
      orderNo: '4IXIYFH',
      coNo: '05LQ7RR2LO',
      status: 'CONFIRMED',
      orderSaving: '₹ 56.34',
    },
  ];
  const getStatus = (val: string) => {
    switch (val) {
      case 'SUBMITTED':
        return theme.orderStatusTags.submitted;
      case 'SUBMITTED BY CFA':
        return theme.orderStatusTags.submitted;
      case 'ACKNOWLEDGED…':
        return theme.orderStatusTags.submitted;
      case 'REJECTED BY CFA':
        return theme.orderStatusTags.cancelled;
      case 'WAITING FOR CONFIRMATION':
        return theme.orderStatusTags.waiting;
      case 'CONFIRMED':
        return theme.orderStatusTags.submitted;
      case 'BILLED':
        return theme.orderStatusTags.billed;
      case 'DISPATCHED':
        return theme.orderStatusTags.billed;
      case 'Product Not Found':
        return theme.orderStatusTags.cancelled;
      default:
        return null;
    }
  };
  const getTag = (val: string) => {
    const style = getStatus(val);
    return (
      <div
        style={{
          backgroundColor: style?.backgroundColor,
          padding: '4px 8px',
          borderRadius: '4px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            color: style?.text,
            margin: 0,
            textTransform: 'uppercase',
            fontSize: 12,
            letterSpacing: 1,
            // paddingTop: val === 'WaitingForCNF' ? 2 : 0,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {titleTruncate(val, 12)}
        </p>
      </div>
    );
  };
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
      accessor: (data: any) => {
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
              {/* {data.orderMetaData.erpOrderNumber ??
                data.orderMetaData.refOrderNumber} */}
              {/* {titleTruncate(data.fulfillmentAddress, 25)} */}
              {data?.skuCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'coNo',
      Header: () => tableHeader('Co No.'),
      accessor: (data: any) => {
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
              {/* View Details */}
              {data?.coNo}
            </p>
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => tableHeader('Product Title'),
      accessor: (data: any) => {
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
              {/* {moment(data?.documentDate).format('DD MMM, YYYY')} */}
              {/* {data.GSTNumber} */}
              {data?.title}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderNo',
      Header: () => tableHeader('Order No.'),
      accessor: (data: any) => {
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
              {/* {data.postalCode} */}
              {/* {data?.orderLine?.length} */}
              {data?.orderNo}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: any) => {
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
              {/* {data?.orderLine?.length} */}
              {getTag(data?.status)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pts',
      Header: () => tableHeader('PTS'),
      accessor: (data: any) => {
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
              {data?.pts}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedQty',
      Header: () => tableHeader('Ordered Qty'),
      accessor: (data: any) => {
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
              {data?.orderQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedAmt',
      Header: () => tableHeader('Ordered Amt'),
      accessor: (data: any) => {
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
              {data?.orderAmt}
            </p>
          </div>
        );
      },
    },
    {
      id: 'tax',
      Header: () => tableHeader('Tax'),
      accessor: (data: any) => {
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
              {data?.tax}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderSaving',
      Header: () => tableHeader('Order Saving'),
      accessor: (data: any) => {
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
              {data?.orderSaving}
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
