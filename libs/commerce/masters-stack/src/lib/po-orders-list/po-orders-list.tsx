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
      Header: () => tableHeader('PO Number'),
      accessor: (data: PoFile) => {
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
              handleNavigate(data?.number);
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
              {data?.number}
            </p>
          </div>
        );
      },
    },
    {
      id: 'date',
      Header: () => tableHeader('Order Date'),
      accessor: (data: PoFile) => {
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
              {moment(data?.uploadedDate).format('DD MMM, YYYY')}
            </p>
          </div>
        );
      },
    },
    {
      id: 'skuCount',
      Header: () => tableHeader('SKU Count'),
      accessor: (data: PoFile) => {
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
      id: 'orderedValue',
      Header: () => tableHeader('Order Value'),
      accessor: (data: PoFile) => {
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
              {data?.totalWithTax}
            </p>
          </div>
        );
      },
    },
    {
      id: 'orderSaving',
      Header: () => tableHeader('Order Saving'),
      accessor: (data: PoFile) => {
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
              {data?.discount}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceQty',
      Header: () => tableHeader('Invoice Qty'),
      accessor: (data: PoFile) => {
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
              {data?.invoice?.totalQty}
            </p>
          </div>
        );
      },
    },
    {
      id: 'invoiceAmt',
      Header: () => tableHeader('Invoice Amt'),
      accessor: (data: PoFile) => {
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
              {data?.invoice?.totalWithTax}
            </p>
          </div>
        );
      },
    },
    {
      id: 'download',
      Header: () => tableHeader(''),
      accessor: (data: PoFile) => {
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
    <ReactTable
      columns={columns}
      data={data ?? []}
      isCustomer={false}
      navigation={() => {}}
      padding={5}
      rowBorder={true}
    />
  );
};

export default PoOrdersList;
