import React, { useMemo } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { View } from 'react-native';
import { LoadingSpinner, ReactTable } from '@zonofi/shared';
import { OSVGS } from '../svg';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { dispatch, updateOrderDetails } from '@zonofi/seller-rtk-store';
interface OrderListProps {
  sellerWorkspaceId: string;
  customerWorkspaceId: string;
  handleSortBy?: (value: string, type: string) => void;
  sortByOrderValue?: (value: boolean) => void;
  setSortByOrderValue?: (value: boolean) => void;
  setSortByOrderDate?: (value: boolean) => void;
  sortByOrderDate?: (date: boolean) => void;
  transactionType?: string;
  orderList?: any;
}

export const OrderList: React.FC<OrderListProps> = ({
  sellerWorkspaceId,
  customerWorkspaceId,
  handleSortBy,
  sortByOrderValue,
  setSortByOrderValue,
  setSortByOrderDate,
  sortByOrderDate,
  transactionType,
  orderList,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get('wid');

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
            color: '#9295a5',
            fontFamily: 'Fira Sans',
            fontWeight: 500,
          }}
        >
          {headerText}
        </span>
      </div>
    );
  };

  const getSvgComponent = (flip) => {
    return flip ? (
      <img
        alt=""
        src={OSVGS.sortbyIcon}
        style={{
          transform: 'rotate(180deg)',
          marginLeft: '5px',
          marginTop: '2px',
        }}
      />
    ) : (
      <img
        alt=""
        src={OSVGS.sortbyIcon}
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
        break;
      case 'Active':
        return 'active';
        break;
      case 'PaymentAuthorized':
        return 'draft';
        break;
      default:
        return val;
        break;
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
              color: '#9295a5',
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
              color: '#9295a5',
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
              // setSortByOrderDate(!sortByOrderDate);
              let type = sortByOrderDate ? 'ASC' : 'DESC';
              console.log('sortByOrderDate', sortByOrderDate, type);
              // handleSortBy('orderPlacedAt', type);
            }}
          >
            <span
              style={{
                textAlign: 'center',
                fontSize: '12px',
                color: '#9295a5',
                marginRight: '2px',
              }}
            >
              {'Order date'}
            </span>

            {getSvgComponent(sortByOrderDate)}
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
        return tableHeader('Total items');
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
              // setSortByOrderValue(!sortByOrderValue);
              let type = sortByOrderValue ? 'DESC' : 'ASC';
              console.log('sortByOrderValue', sortByOrderValue, type);
              // handleSortBy('subTotalWithTax', type);
            }}
          >
            <span
              style={{
                textAlign: 'center',
                fontSize: '12px',
                color: '#9295a5',
                marginRight: '2px',
                fontFamily: 'Fira Sans',
                fontWeight: 500,
              }}
            >
              {'Order Value'}
            </span>
            {getSvgComponent(sortByOrderValue)}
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
              textAlign: "right",
              width: "80%",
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
              width:"99%",
            }}
          >
            <div
              style={{
                backgroundColor:
                  data?.status === 'Active'
                    ? '#1e3334'
                    : data?.status === 'Cancelled'
                    ? '#36282e'
                    : data?.status === 'PaymentAuthorized'
                    ? 'rgb(0, 166, 109)'
                    : '#2d2e38',
                padding: '4px 8px',
                borderRadius: '4px',
                textAlign: 'center',
              }}
            >
              <p
                style={{
                  color:
                    data?.status === 'Active'
                      ? '#00c17f'
                      : data?.status === 'Cancelled'
                      ? '#e85b49'
                      : data.status === 'PaymentAuthorized'
                      ? 'white'
                      : '#9295a5',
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
                style={{ width: '24px', height: '24px', color: '#9295a5' }}
                src={OSVGS.rightArrowCircleIconActive}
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
    dispatch(
      updateOrderDetails({
        id: id,
        sellerWorkspaceId: sellerWorkspaceId,
        customerWorkspaceId: customerWorkspaceId,
      })
    );
    navigate(`/order-details?wid=${sellerWorkspaceId}&orderId=${id}`);
  };

  return (
    <View style={{ flex: 1, maxHeight: '82.3vh' }}>
      {false ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <ReactTable
          columns={columns}
          data={orderList ?? []}
          isCustomer={false}
          navigation={handleNavigate}
          padding={0}
        />
      )}
    </View>
  );
};

export default OrderList;
