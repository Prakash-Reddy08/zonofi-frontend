import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OrdersListProps {
  navigate: (path?: string) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({ navigate }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const orderList: any = [
    {
      id: 1,
      orderNo: '4IXIYFH',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 2,
      orderNo: 'X98BO3P',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED BY CFA',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 3,
      orderNo: 'YSJJLIU',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'ACKNOWLEDGED…',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 4,
      orderNo: '37UMCKC',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'REJECTED BY CFA',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 5,
      orderNo: 'RMYKOTG',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'WAITING FOR CONFIRMATION',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 6,
      orderNo: 'X7CSEJ0',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'CONFIRMED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 7,
      orderNo: 'T2Q2ZZZ',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'BILLED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 8,
      orderNo: '6SZZNL4',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'DISPATCHED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 9,
      orderNo: '4IXIYFF',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 10,
      orderNo: '4IXIYFK',
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      status: 'SUBMITTED',
      coNo: '05LQ7RR2LO',
      skuCount: 50,
      orderedAmt: '₹ 20,854.00',
      invNo: '2JN8VF',
      invAmt: '₹ 86,631.00',
      invQty: 13,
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
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {titleTruncate(val, 12)}
        </p>
      </div>
    );
  };
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/orderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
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
      '',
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
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
              paddingLeft: 10,
            }}
            onClick={() => {
              handleNavigate(data?.id);
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.table.underline,
                fontFamily: theme.fontConfig.regular.fontFamily,
                textDecoration: 'underline',
              }}
            >
              {/* {data.id} */}
              {data?.orderNo}
              {/* {data.fulfillmentLocationCode} */}
            </p>
          </div>
        );
      },
    },
    {
      id: 'poNo',
      Header: () => tableHeader('PO No.'),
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
              {data?.poNo}
            </p>
          </div>
        );
      },
    },
    {
      id: 'date',
      Header: () => tableHeader('Order Date'),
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
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.orderDate}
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
            {getTag(data?.status)}
          </div>
        );
      },
    },
    {
      id: 'coNo',
      Header: () => tableHeader('CO No.'),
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
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.coNo}
            </p>
          </div>
        );
      },
    },

    {
      id: 'skuCount',
      Header: () => tableHeader('SKU Count'),
      accessor: (data: any) => {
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
              {data?.skuCount}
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
              {data?.orderedAmt}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceNo',
      Header: () => tableHeader('Invoice No.'),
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
              {data?.invNo}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmt',
      Header: () => tableHeader('Invoice Amt'),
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
              {data?.invAmt}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceQty',
      Header: () => tableHeader('Invoice Qty'),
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
              {data?.invQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'cart',
      Header: () => tableHeader(''),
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
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'end',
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
