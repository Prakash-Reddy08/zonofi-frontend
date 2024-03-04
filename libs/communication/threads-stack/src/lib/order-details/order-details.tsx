import { Skeleton } from '@mui/material';
import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import {
  OrderStatusEnum,
  ThemeContext,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OrderDetailsProps {
  orderData: CreateOrderResponse;
  handleNavigate: () => void;
  isLoading: boolean;
}

export const OrderDetails: React.FC<OrderDetailsProps> = ({
  orderData,
  handleNavigate,
  isLoading,
}) => {
  const renderWithSkeleton = (value: any) => {
    return isLoading ? (
      <Skeleton animation="wave" variant="text" width={120} />
    ) : (
      value
    );
  };

  const { theme } = useContext(ThemeContext);

  return (
    <div className="details">
      <div className="card card_first">
        <div className="item__row">
          <div className="item">
            <div className="item__header" style={theme.fontConfig.regular}>
              Order Number
            </div>
            <div className="item__value" style={theme.fontConfig.regular}>
              {renderWithSkeleton(orderData?.refOrderNumber || '-')}
            </div>
          </div>
          <div className="item">
            <div className="item__header" style={theme.fontConfig.regular}>
              Created On
            </div>
            <div className="item__value" style={theme.fontConfig.regular}>
              {renderWithSkeleton(
                moment(orderData?.createdAt).format('D MMM YYYY, hh:mm A')
              )}
            </div>
          </div>
        </div>
        <div className="item__row">
          <div className="item">
            <div className="item__header" style={theme.fontConfig.regular}>
              PO Number
            </div>
            <div className="item__value" style={theme.fontConfig.regular}>
              {renderWithSkeleton(orderData?.poFile?.poNumber || '-')}
            </div>
          </div>
          <div className="item">
            <div className="item__header" style={theme.fontConfig.regular}>
              CO Number
            </div>
            <div className="item__value">{'-'}</div>
          </div>
        </div>
      </div>
      <div className="card card_second">
        <div className="item__row">
          <div className="item__header" style={theme.fontConfig.semiBoldRegFW}>
            Total Order Value
          </div>
          <div className="item__value">
            {renderWithSkeleton(
              getFormattedAmount(
                Number(orderData?.subTotal) + Number(orderData?.discount)
              )
            )}
          </div>
        </div>
        <div className="item__row">
          <div className="item__header" style={theme.fontConfig.regular}>
            Scheme Savings
          </div>
          <div
            className="item__value item__value__green"
            style={theme.fontConfig.regular}
          >
            {renderWithSkeleton(
              getFormattedAmount(Number(orderData?.discount))
            )}
          </div>
        </div>
        <div className="item__row">
          <div className="item__header" style={theme.fontConfig.regular}>
            Tax
          </div>
          <div className="item__value" style={theme.fontConfig.regular}>
            {renderWithSkeleton(
              getFormattedAmount(Number(orderData?.taxAmount))
            )}
          </div>
        </div>
        <div className="item__row">
          <div className="item__header" style={theme.fontConfig.regular}>
            Net Order Value
          </div>
          <div className="item__value" style={theme.fontConfig.regular}>
            {renderWithSkeleton(
              getFormattedAmount(Number(orderData?.subTotalWithTax))
            )}
          </div>
        </div>
      </div>
      {orderData?.status !== OrderStatusEnum.ADDING_ITEMS && (
        <div className="card">
          <div className="item__header" style={theme.fontConfig.regular}>
            Link
          </div>
          <div
            className="item__link"
            style={theme.fontConfig.semiBoldRegFW}
            onClick={handleNavigate}
          >
            <Icon
              name="external-link-alt"
              type="font-awesome5"
              color="#4481B4"
              size={14}
            />
            View in Orders
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;
