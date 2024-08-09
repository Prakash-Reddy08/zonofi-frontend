import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import { OrderData, useAppSelector } from '@zonofi/zono-money-helpers';
import { LineDiscount, getCustomerInvite } from '@zonofi/zono-money-store';
import moment from 'moment';
import React, { useContext } from 'react';

type Props = {
  orderData: any;
};

export interface DiscountDetails {
  oldPrice: number;
  newPrice: number;
  quantity: number;
  discount: number | undefined;
  lineDiscount?: LineDiscount;
}

const OrderDetailsScreenLayout = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { buyer, seller } = inviteDetails;
  const orderItems = [
    {
      title: 'Chilly Powder Premium 500 gm',
      buyingPrice: 143,
      qty: 10,
      totalAmount: 1430,
    },
    {
      title: 'Chilly Powder Premium 1000 gm',
      buyingPrice: 143,
      qty: 10,
      totalAmount: 2860,
    },
    {
      title: 'Sauce - Red Chilli Premium 200 gm',
      buyingPrice: 243,
      qty: 10,
      totalAmount: 2430,
    },
    {
      title: 'Sauce - Red Chilli Premium 50 gm',
      buyingPrice: 60,
      qty: 10,
      totalAmount: 600,
    },
  ];
  console.log(props?.orderData, 'orderData');
  return (
    <div className="screen" style={{ ...theme.fontConfig.regular, gap: '0px' }}>
      <div
        id="header_section"
        style={{
          background: '#589981',
          width: '100%',
          height: '52px',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0px 14px',
          margin: '0px',
          boxSizing: 'border-box',
          position: 'fixed',
          top: 0,
          zIndex: 9,
        }}
      >
        <div style={{ display: 'flex' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img height={18} src={SVGS.UserProfileIcon} />
          </div>
          <div
            style={{
              paddingLeft: '10px',
              fontSize: '16px',
              lineHeight: '20px',
              ...theme.fontConfig.condensedSemiBold,
            }}
          >
            Hello, {buyer.name}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <img src={SVGS.ZoTokLogo} />
        </div>
      </div>
      <div
        id="orderdetails_main_section"
        style={{
          width: '100%',
          height: '100%',
          background: '#f1f1f1',
          padding: '0px 14px',
          margin: '0px',
          boxSizing: 'border-box',
          marginTop: '52px',
        }}
      >
        <div
          id="orderdetails_top"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 0',
          }}
        >
          <div>
            <h3
              style={{
                padding: '0 0 0px',
                margin: 0,
                fontSize: '20px',
                lineHeight: '20px',
                color: '#091E42',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              {}
              Order details
            </h3>
            <p
              style={{
                padding: 0,
                margin: 0,
                fontSize: '12px',
                color: '#758195',
              }}
            >
              Created on{' '}
              {moment(props?.orderData?.createdDate).format(
                'DD MMM YYYY, hh:mm A'
              )}
            </p>
          </div>
          <div>
            <p
              style={{
                background: '#D6EAED',
                borderRadius: '2px',
                boxShadow: 'none',
                border: 'none',
                padding: '6px 10px',
                margin: 0,
                color: '#0067FF',
                fontSize: '14px',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              {props?.orderData?.status || '-'}
            </p>
          </div>
        </div>
        <div
          id="itemorder_section"
          style={{
            background: '#fff',
            borderRadius: '12px',
            padding: 0,
            margin: '0 0 10px',
          }}
        >
          <h4
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '18px',
              color: '#091E42',
              borderBottom: '1px solid #F1F2F4',
              ...theme.fontConfig.condensedSemiBold,
            }}
          >
            {props?.orderData?.lines?.length} items in the order
          </h4>
          {props?.orderData?.discount ? (
            <div
              id="congrats_order"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '12px',
                color: '#249F6C',
                background: '#DEF8ED',
                padding: '10px 15px',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              <p style={{ padding: 0, margin: 0 }}>
                <img
                  style={{
                    margin: '0px 3px 0 0',
                    position: 'relative',
                    top: '2px',
                  }}
                  height={14}
                  src={SVGS.DiscountIcon}
                />
                {`Congratulations! You've got ₹${props?.orderData?.discount} off by scheme savings!`}
              </p>
            </div>
          ) : (
            ''
          )}
          <div
            id="orderdetails_itemlist"
            style={{ padding: '0px 0 10px', margin: '0px' }}
          >
            {props?.orderData?.lines.map((orderItem) => {
              let isDiscountApplied = false;
              const discountDetails: DiscountDetails = {
                oldPrice: orderItem?.price,
                newPrice: orderItem?.newPrice,
                quantity: orderItem?.quantity,
                lineDiscount: orderItem?.lineDiscount,
                discount: orderItem?.lineDiscount?.discount,
              };
              if (Number(discountDetails?.lineDiscount?.discount) > 0) {
                isDiscountApplied = true;
              }
              const discountValue = () => {
                if (discountDetails?.lineDiscount?.discountType === 'percent') {
                  return `${discountDetails?.lineDiscount?.discount} %`;
                } else {
                  return false;
                }
              };
              return (
                <div
                  key={orderItem.title}
                  style={{
                    borderBottom: '1px solid #F1F2F4',
                    padding: '12px 16px',
                    margin: 0,
                  }}
                >
                  <h4
                    style={{
                      padding: '0 0 0px',
                      margin: 0,
                      fontSize: '14px',
                      color: '#091E42',
                      ...theme.fontConfig.condensedSemiBold,
                    }}
                  >
                    {
                      //@ts-ignore
                      orderItem?.title
                    }
                  </h4>
                  {isDiscountApplied && (
                    <p
                      id="orderdetails_offer"
                      style={{
                        fontSize: '12px',
                        color: '#249F6C',
                        padding: 0,
                        margin: 0,
                      }}
                    >
                      {discountValue() ? discountValue() : ''} Offer applied!
                      <span
                        style={{
                          color: '#758195',
                          padding: '0 5px',
                          margin: 0,
                        }}
                      >
                        worth
                      </span>
                      ₹
                      {Number(orderItem?.linePrice) -
                        orderItem?.discountedTotal}
                    </p>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0 0 0px',
                      margin: 0,
                    }}
                  >
                    <p
                      style={{
                        padding: 0,
                        margin: 0,
                        fontSize: '12px',
                        fontWeight: 'normal',
                        ...theme.fontConfig.condensedSemiBold,
                      }}
                    >
                      <span
                        style={{
                          color: '#758195',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        Buying Price:{' '}
                      </span>
                      ₹{orderItem?.discountedPrice}
                    </p>
                    <p
                      style={{
                        padding: 0,
                        margin: 0,
                        fontSize: '12px',
                        fontWeight: 'normal',
                        ...theme.fontConfig.condensedSemiBold,
                      }}
                    >
                      <span
                        style={{
                          color: '#758195',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        Qty:{' '}
                      </span>
                      {orderItem.quantity}
                    </p>
                    <p
                      style={{
                        padding: 0,
                        margin: 0,
                        fontSize: '12px',
                        fontWeight: 'normal',
                        ...theme.fontConfig.condensedSemiBold,
                      }}
                    >
                      <span
                        style={{
                          color: '#758195',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        Total Amount:{' '}
                      </span>
                      {getFormattedAmount(orderItem?.discountedTotal)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          id="bill_details"
          style={{
            background: '#fff',
            borderRadius: '12px',
            padding: 0,
            margin: '0 0 10px',
          }}
        >
          <h4
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '18px',
              color: '#091E42',
              borderBottom: '1px solid #F1F2F4',
              ...theme.fontConfig.condensedSemiBold,
            }}
          >
            Bill details
          </h4>
          <div
            id="billdetails_list"
            style={{
              padding: '12px 16px',
              margin: 0,
              fontSize: '14px',
              color: '#091E42',
            }}
          >
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '0px 0 6px',
                margin: '0px',
              }}
            >
              <li style={{ width: '90px' }}>SKU Count</li>
              <li
                style={{
                  borderBottom: '1px dashed #acacac',
                  width: 'calc(100% - 180px)',
                  height: '1px',
                }}
              ></li>
              <li style={{ width: '90px', textAlign: 'right' }}>
                {props?.orderData?.lines?.length < 10
                  ? props?.orderData?.lines?.length.toString().padStart(2, '0')
                  : props?.orderData?.lines?.length}
              </li>
            </ul>
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '0px 0 6px',
                margin: '0px',
              }}
            >
              <li style={{ width: '100px' }}>Order Amount</li>
              <li
                style={{
                  borderBottom: '1px dashed #acacac',
                  width: 'calc(100% - 190px)',
                  height: '1px',
                }}
              ></li>
              <li style={{ width: '90px', textAlign: 'right' }}>
                {getFormattedAmount(props?.orderData?.total)}
              </li>
            </ul>
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '0px 0 6px',
                color: '#2ABB7F',
                margin: '0px',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              <li style={{ width: '110px' }}>Scheme Savings</li>
              <li
                style={{
                  borderBottom: '1px dashed #acacac',
                  width: 'calc(100% - 200px)',
                  height: '1px',
                }}
              ></li>
              <li style={{ width: '90px', textAlign: 'right' }}>
                - {getFormattedAmount(props?.orderData?.discount)}
              </li>
            </ul>
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '0px 0 6px',
                margin: '0px',
              }}
            >
              <li style={{ width: '100px' }}>Gross Amount</li>
              <li
                style={{
                  borderBottom: '1px dashed #acacac',
                  width: 'calc(100% - 190px)',
                  height: '1px',
                }}
              ></li>
              <li style={{ width: '90px', textAlign: 'right' }}>
                {getFormattedAmount(
                  props?.orderData?.total - props?.orderData?.discount
                )}
              </li>
            </ul>
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '0px 0 6px',
                margin: '0px',
              }}
            >
              <li style={{ width: '70px' }}>GST Tax</li>
              <li
                style={{
                  borderBottom: '1px dashed #acacac',
                  width: 'calc(100% - 160px)',
                  height: '1px',
                }}
              ></li>
              <li
                style={{ color: '#DD360C', width: '90px', textAlign: 'right' }}
              >
                + {getFormattedAmount(props?.orderData?.tax)}
              </li>
            </ul>
            <ul
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                listStyle: 'none',
                padding: '10px 0 5px',
                margin: '6px 0 0',
                fontWeight: 'bold',
                borderTop: '1px solid #F1F2F4',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              <li>Net Order Amount</li>
              <li style={{ textAlign: 'right' }}>
                {getFormattedAmount(props?.orderData?.totalWithTax)}
              </li>
            </ul>
          </div>
        </div>

        <div
          id="order_summary"
          style={{
            background: '#fff',
            borderRadius: '12px',
            padding: 0,
            margin: '0 0 10px',
          }}
        >
          <h4
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '18px',
              color: '#091E42',
              borderBottom: '1px solid #F1F2F4',
              ...theme.fontConfig.condensedSemiBold,
            }}
          >
            Order summary
          </h4>
          <div
            id="ordersummary_list"
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '12px',
              color: '#091E42',
            }}
          >
            <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 15px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>Order Id</li>
              <li
                style={{
                  ...theme.fontConfig.condensedSemiBold,
                  fontSize: '14px',
                }}
              >
                {props?.orderData?.orderNumber}
              </li>
            </ul>
            {/* <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 15px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>
                Invoice Id
              </li>
              <li style={{ ...theme.fontConfig.condensedSemiBold }}>
                INVB5283126
              </li>
            </ul>
            <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 15px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>
                Payment Id
              </li>
              <li style={{ ...theme.fontConfig.condensedSemiBold }}>
                765038728503717436
              </li>
            </ul> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsScreenLayout;
