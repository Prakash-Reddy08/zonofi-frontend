import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  PoFile,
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
  AllInclusiveTable,
} from '@zonofi/shared';
import moment from 'moment';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
  data: PoFile[];
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
}

interface Row {
  original: PoFile;
}

export const PoOrdersList: React.FC<PoOrdersListProps> = ({
  navigate,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  const sortByColumns = (headerText: string) => {
    switch (headerText) {
      case 'Order Date':
        setSortBy('orderDate');
        break;
      case 'SKU Count':
        setSortBy('skuCount');
        break;
      case 'Order Value':
        setSortBy('orderedAmount');
        break;
      case 'Order Saving':
        setSortBy('orderSavings');
        break;
      case 'Invoice Amt':
        setSortBy('invoicedAmount');
        break;
      default:
        setSortBy('');
        break;
    }
  };
  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/poOrderDetails?oid=${id}`
    );
    dispatch(updateHeaderVisible(false));
  };
  const tableHeader = (headerText: string) => {
    // const renderWidth = () => {
    //   switch (headerText) {
    //     case 'PO Number':
    //       return '9vw';
    //     case 'Order Date':
    //       return '6vw';
    //     case 'SKU Count':
    //       return '6vw';
    //     case 'Order Value':
    //       return '6vw';
    //     case 'Order Saving':
    //       return '6vw';
    //     case 'Invoice Qty':
    //       return '6vw';
    //     case 'Invoice Amt':
    //       return '6vw';
    //     default:
    //       return '3vw';
    //   }
    // };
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
    // let justifyContent = numberList.includes(headerText) ? 'flex-start' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          // width: renderWidth(),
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
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  sortByColumns(headerText);
                  if (sortDirection === 'ASC') {
                    setSortDirection('DESC');
                  } else {
                    setSortDirection('ASC');
                  }
                }}
              />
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
      header: () => tableHeader('PO Number'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              paddingLeft: 10,
            }}
            onClick={() => {
              handleNavigate( original?.number);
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
              {original?.number}
            </p>
          </div>
        );
      },
    },
    {
      id: 'date',
      header: () => tableHeader('Order Date'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {moment(original?.uploadedDate).format('DD MMM, YYYY')}
            </p>
          </div>
        );
      },
    },
    {
      id: 'skuCount',
      header: () => tableHeader('SKU Count'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {original?.skuCount}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderedValue',
      header: () => tableHeader('Order Value'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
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
              {original?.totalWithTax}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderSaving',
      header: () => tableHeader('Order Saving'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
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
              {original?.discount}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceQty',
      header: () => tableHeader('Invoice Qty'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {original?.invoice?.totalQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmt',
      header: () => tableHeader('Invoice Amt'),
      cell: (data: { row: Row }) => {
        const original = data?.row.original;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 22,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {original?.invoice?.totalWithTax}
            </p>
          </div>
        );
      },
    },
    {
      id: 'download',
      header: () => tableHeader(''),
      cell: (data: { row: Row }) => {
        return (
            <Icon
              type={'antdesign'}
              name={'download'}
              color={'#4481B4'}
              size={16}
            />
        );
      },
    },
  ];
  return (
    <AllInclusiveTable
      columns={columns}
      data={data ?? []}
    />
  );
};

export default PoOrdersList;
