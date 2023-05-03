import React, { useContext, useMemo } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { View } from 'react-native';
import {
  checkRouteType,
  colors,
  currencyFormat,
  fontConfig,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  OrderData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface OrderListProps {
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

export const OrderList: React.FC<OrderListProps> = ({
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
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(orderList, 'orderList');
  const tableHeader = (headerText: string) => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginLeft: '-10px',
        }}
      >
        <span
          style={{
            textAlign: 'center',
            fontSize: '12px',
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </span>
      </div>
    );
  };

  const getSvgComponent = (flip: boolean) => {
    return flip ? (
      <img
        alt=""
        src={SVGS.Sort}
        style={{
          transform: 'rotate(180deg)',
          marginLeft: '5px',
          marginTop: '2px',
        }}
      />
    ) : (
      <img
        alt=""
        src={SVGS.Sort}
        style={{ marginLeft: '5px', marginTop: '2px' }}
      />
    );
  };

  const renderRow = (value: string) => {
    return (
      <p
        style={{
          textAlign: 'center',
          fontSize: '14px',
          paddingTop: '12px',
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {value}
      </p>
    );
  };

  const getStatus = (val: string) => {
    switch (val) {
      case 'WaitingForCNF':
        return 'Submitted';
      case 'Active':
        return 'active';
      case 'PaymentAuthorized':
        return 'draft';
      default:
        return val;
    }
  };

  const columnData = [
    {
      id: 'OrderId.',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '12px',
              color: colors.manatee.color,
              display: 'flex',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Order Id.
          </div>
        );
      },
      accessor: (data: OrderData) => {
        return (
          <div>
            <text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
              }}
            >
              {data.id}
            </text>
          </div>
        );
      },
    },
    {
      id: 'Po No.',
      Header: () => {
        return (
          <div
            style={{
              textAlign: 'left',
              fontSize: '12px',
              color: colors.manatee.color,
              display: 'flex',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Po No.
          </div>
        );
      },
      accessor: (data: OrderData) => {
        return (
          <div>
            <text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
              }}
            >
              {data.orderMetaData.erpOrderNumber ??
                data.orderMetaData.refOrderNumber}
            </text>
          </div>
        );
      },
    },
    {
      id: 'Order date',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
            onClick={() => {
              if (sortByOrderDate === 'ASC') {
                handleSortBy('DESC', 'orderPlacedAt');
                setSortByOrderDate('DESC');
              } else {
                handleSortBy('ASC', 'orderPlacedAt');
                setSortByOrderDate('ASC');
              }
            }}
          >
            <span
              style={{
                textAlign: 'center',
                fontSize: '12px',
                color: colors.manatee.color,
                marginRight: '2px',
              }}
            >
              {'Order Date'}
            </span>

            {getSvgComponent(sortByOrderDate === 'ASC')}
          </div>
        );
      },
      accessor: (data: OrderData) => {
        return renderRow(moment(data?.documentDate).format('DD MMM, YYYY'));
      },
    },
    {
      id: 'Total items',
      Header: () => {
        return tableHeader('Total Items');
      },
      accessor: (data: { orderLine: any }) => {
        return (
          <div
            style={{
              textAlign: 'center',
              fontSize: '14px',
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {data.orderLine.length}
          </div>
        );
      },
    },
    {
      id: 'Order value',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
            }}
            onClick={() => {
              if (sortByOrderValue === 'ASC') {
                handleSortBy('DESC', 'totalWithTax');
                setSortByOrderValue('DESC');
              } else {
                handleSortBy('ASC', 'totalWithTax');
                setSortByOrderValue('ASC');
              }
            }}
          >
            <span
              style={{
                textAlign: 'center',
                fontSize: '12px',
                color: colors.manatee.color,
                marginRight: '2px',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {'Order Value'}
            </span>
            {getSvgComponent(sortByOrderValue === 'ASC')}
          </div>
        );
      },
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              fontSize: '14px',
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'right',
              width: '80%',
            }}
          >
            {currencyFormat.format(Number(data?.totalWithTax))}
          </div>
        );
      },
    },
    {
      id: 'Status',
      Header: () => {
        return tableHeader('Status');
      },
      accessor: (data: OrderData) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              alignContent: 'center',
              alignSelf: 'center',
              marginLeft: '12%',
              width: '99%',
            }}
          >
            <div
              style={{
                backgroundColor:
                  data?.status === 'Active'
                    ? colors.mediumJungleGreen.color
                    : data?.status === 'Cancelled'
                    ? colors.blackCoffee.color
                    : data?.status === 'PaymentAuthorized'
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
                    data?.status === 'Active'
                      ? colors.munsellGreen.color
                      : data?.status === 'Cancelled'
                      ? colors.venetianRed.color
                      : data.status === 'PaymentAuthorized'
                      ? colors.white.color
                      : colors.manatee.color,
                  margin: 0,
                  textTransform: 'uppercase',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  paddingTop: data?.status === 'WaitingForCNF' ? 2 : 0,
                  ...fontConfig.default.bold,
                }}
              >
                {getStatus(data?.status)}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      id: 'arrow',
      accessor: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                width: '24px',
                height: '24px',
                borderRadius: '12px',
              }}
            >
              <img
                style={{
                  width: '24px',
                  height: '24px',
                  color: colors.manatee.color,
                }}
                src={SVGS.rightArrowCircleIconActive}
                alt="<"
              />
            </div>
          </div>
        );
      },
    },
  ];

  if (transactionType === 'P') {
    const index = columnData.findIndex(
      (value) => value.id === 'CustomerName&Code'
    );
    columnData.splice(index, 1);
  }

  const columns = useMemo(() => columnData, []);

  const handleNavigate = (id: number) => {
    navigate(
      `/admin/${checkRouteType(
        principalWorkspaceDetails?.type ?? ''
      )}/orderDetails?oid=${id}`
    );
  };

  return (
    <View style={{ flex: 1, maxHeight: '83%' }}>
      <ReactTable
        columns={columns}
        data={orderList ?? []}
        isCustomer={false}
        navigation={handleNavigate}
        padding={0}
      />
    </View>
  );
};

export default OrderList;
