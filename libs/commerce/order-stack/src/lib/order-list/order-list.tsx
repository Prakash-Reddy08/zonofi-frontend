import React, { useMemo } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { View } from 'react-native';
import { ReactTable,colors } from '@zonofi/shared';
import { SVGS } from '../../../../Assets';
import { getPrincipalWorkspaceDetails, OrderData, useAppSelector } from '@zonofi/seller-rtk-store';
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
  inviteId
}) => {

  const principalWorkspaceDetails = useAppSelector(getPrincipalWorkspaceDetails);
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
            fontFamily: 'Fira Sans',
            fontWeight: 500,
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

  const renderRow = (value: any) => {
    return (
      <p
        style={{
          textAlign: 'center',
          fontSize: '14px',
          paddingTop: '12px',
          fontFamily: 'Fira Sans',
          fontWeight: 500,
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
              fontFamily: 'Fira Sans',
              fontWeight: 500,
            }}
          >
            Order Id.
          </div>
        );
      },
      accessor: (data: { id: any }) => {
        return (
          <div>
            <text
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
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
              fontFamily: 'Fira Sans',
              fontWeight: 500,
            }}
          >
            Po No.
          </div>
        );
      },
      accessor: (data: { orderMetaData: any }) => {
        return (
          <div>
            <text
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              {data.orderMetaData.erpOrderNumber ??
                data.orderMetaData.refOrderNumber}
            </text>
          </div>
        );
      },
    },
    // {
    //   id: 'CustomerName&Code',
    //   Header: () => {
    //     return tableHeader('Customer name\n& code');
    //   },
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           textAlign: 'left',
    //           fontSize: '14px',
    //           color: 'white',
    //           flexDirection: 'column',
    //           // paddingTop: "12px",
    //         }}
    //       >
    //         <div>
    //           {' '}
    //           <text>{data.workspaceName}</text>
    //         </div>
    //         <div>
    //           {' '}
    //           <text
    //             style={{
    //               fontSize: '12px',
    //               lineHeight: '20px',
    //               color: '#a1a3b4',
    //               fontFamily: 'Fira Sans',
    //               fontWeight: 500,
    //             }}
    //           >
    //             {data.customerCode ?? '-'}
    //           </text>
    //         </div>
    //       </div>
    //     );
    //   },
    // },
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
              fontFamily: 'Fira Sans',
              fontWeight: 500,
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
      accessor: (data: { documentDate: any }) => {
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
              fontFamily: 'Fira Sans',
              fontWeight: 500,
            }}
          >
            {data.orderLine.length}
          </div>
        );
      },
    },
    // {
    //   id: 'Original Value',
    //   Header: () => {
    //     return tableHeader('Original Value');
    //   },
    //   accessor: (data: { subTotalWithTax: string }) => {
    //     return (
    //       <div
    //         style={{
    //           textAlign: 'center',
    //           fontSize: '14px',
    //           fontFamily: 'Fira Sans',
    //           fontWeight: 500,
    //         }}
    //       >

    //         {data?.subTotalWithTax ? (
    //           <span>
    //             <sup>₹</sup>
    //             {data.subTotalWithTax.replace(
    //               /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g,
    //               '$1,'
    //             )}
    //           </span>
    //         ) : (
    //           '-'
    //         )}
    //       </div>
    //     );
    //   },
    // },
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
                handleSortBy('DESC', 'subTotalWithTax');
                setSortByOrderValue('DESC');
              } else {
                handleSortBy('ASC', 'subTotalWithTax');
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
                fontFamily: 'Fira Sans',
                fontWeight: 500,
              }}
            >
              {'Order Value'}
            </span>
            {getSvgComponent(sortByOrderValue === 'ASC')}
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              fontSize: '14px',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              textAlign: 'right',
              width: '80%',
            }}
          >
            <sup>₹</sup>
            {data?.totalWithTax?.replace(
              /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g,
              '$1,'
            ) ?? ''}
          </div>
        );
      },
    },
    {
      id: 'Status',
      Header: () => {
        return tableHeader('Status');
      },
      accessor: (data: any) => {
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
                    ? colors.crayolaGreen.secondary
                    : data?.status === 'Cancelled'
                      ? colors.containerColor.secondary
                      : data?.status === 'PaymentAuthorized'
                        ? colors.jade.color
                        : colors.borderGray.color,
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
                          ? 'white'
                          : colors.manatee.color,
                  margin: 0,
                  textTransform: 'uppercase',
                  fontSize: '12px',
                  letterSpacing: '1px',
                  paddingTop: data?.status === 'WaitingForCNF' ? 2 : 0,
                  fontWeight: 'bolder',
                  fontFamily: 'Fira Sans',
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
                style={{ width: '24px', height: '24px', color: colors.manatee.color }}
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
    navigate(`/order-details?swid=${principalWorkspaceDetails?.sellerId}&oid=${id}&cid=${inviteId}`);
  };

  return (
    <View style={{ flex: 1 }}>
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
