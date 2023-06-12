import React, { useContext } from 'react';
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
import moment from 'moment';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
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

export const PoOrdersList: React.FC<PoOrdersListProps> = ({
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
      poNo: 'TNQ9Y6M2NK',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 2,
      poNo: 'WHW2WE6HD8',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 3,
      poNo: 'TNQ9Y6M2NA',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 4,
      poNo: 'TNQ9Y6M2NB',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 5,
      poNo: 'TNQ9Y6M2NC',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 6,
      poNo: 'TNQ9Y6M2NR',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 7,
      poNo: 'TNQ9Y6M2NJ',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 8,
      poNo: 'TNQ9Y6M2NM',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 9,
      poNo: 'TNQ9Y6M2ND',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
    {
      id: 10,
      poNo: 'TNQ9Y6M2NM',
      orderDate: '27/04/2023',
      skuCount: 50,
      orderValue: '₹ 20,854.00',
      orderSaving: '₹ 2,758.00',
      invAmt: '₹ 86,631.00',
      invQty: 13,
    },
  ];
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/poOrderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
  };
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'PO Number':
          return '9vw';
        case 'Order Date':
          return '6vw';
        case 'SKU Count':
          return '6vw';
        case 'Order Value':
          return '6vw';
        case 'Order Saving':
          return '6vw';
        case 'Invoice Qty':
          return '6vw';
        case 'Invoice Amt':
          return '6vw';
        default:
          return '3vw';
      }
    };
    const paddingLeft = headerText === 'PO Number' ? 10 : 0;
    const sortByList = [
      'Order Date',
      'SKU Count',
      'Order Value',
      'Order Saving',
      'Invoice Qty',
      'Invoice Amt',
    ];
    const numberList = [
      'SKU Count',
      'Order Value',
      'Order Saving',
      'Invoice Qty',
      'Invoice Amt',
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
      id: 'poNo',
      Header: () => tableHeader('PO Number'),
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
              {/* {data.orderMetaData.erpOrderNumber ??
                data.orderMetaData.refOrderNumber} */}
              {/* {titleTruncate(data.fulfillmentAddress, 25)} */}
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
              {/* {moment(data?.documentDate).format('DD MMM, YYYY')} */}
              {/* {data.GSTNumber} */}
              {data?.orderDate}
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
              {/* {data.postalCode} */}
              {/* {data?.orderLine?.length} */}
              {data?.skuCount}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedValue',
      Header: () => tableHeader('Order Value'),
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
              {data?.orderValue}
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
                color: '#4F9E52',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.orderSaving}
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

export default PoOrdersList;
