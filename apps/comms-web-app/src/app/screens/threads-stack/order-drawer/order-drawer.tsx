import React, { useEffect, useMemo, useState } from 'react';
import {
  OrderSummary,
  OrderDetails,
  OrderStatusHistory,
  ProductDetails,
} from '@zonofi/comms-threads-stack';
import {
  CreateOrderResponse,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
  useUpdateOrderMutation,
} from '@zonofi/seller-rtk-store';
import './order-drawer.scss';
import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  OrderStatusEnum,
  LoadingSpinner,
  getFormattedAmount,
} from '@zonofi/shared';
import { OrderActionButton } from './order-action-button';
import { useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { isEmpty } from 'lodash';

interface OrderDrawerProps {
  onClose: () => void;
  open: boolean;
  orderId: number;
  customerId: string;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  onClose,
  open,
  orderId,
  customerId,
}) => {
  const navigate = useNavigate();
  const [fetch, response] = useGetOrderDetailsMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = useState('details');
  const loggedInUserType = useGetLoggedInUserType();
  const [isLoading, setIsLoading] = useState(true);
  const [orderData, setOrderData] = React.useState<CreateOrderResponse>();
  // const orderData = useMemo(() => response?.data, [response?.data]);

  const isMountedRef = React.useRef(true);

  const getOrder = () => {
    fetch({
      workspaceId: !isEmpty(selectedPrincipal?.principalWorkspaceId)
        ? selectedPrincipal?.principalWorkspaceId
        : workspaceId,
      orderId,
      dispatchFilters: false,
      body: {
        includeInvoice: true,
        includeTax: true,
        includeCustomer: true,
        includePromotions: true,
        customerId,
      },
    });
  };

  const handleNavigate = () => {
    if (loggedInUserType === 'distributor') {
      navigate(
        CUSTOMER_COMMERCE_APP_ROUTES.ORDERS_VIEW_DETAILS.method(
          orderData?.id,
          selectedPrincipal?.spaceName
        )
      );
    } else {
      navigate(
        `${CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(
          orderData?.id
        )}?customerId=${customerId}`
      );
    }
  };

  const handleApprove = () => {
    approveOrder({
      workspaceId: workspaceId,
      body: [
        {
          orderId: orderId,
          status: OrderStatusEnum.APPROVED,
        },
      ],
    });
  };

  const handleReject = () => {};

  const tabs = {
    details: (
      <OrderDetails orderData={orderData} handleNavigate={handleNavigate} />
    ),
    products: (
      <ProductDetails
        orderId={orderId}
        customerId={customerId}
        getOrder={getOrder}
        orderData={orderData}
      />
    ),
    statusHistory: <OrderStatusHistory orderId={orderId} />,
  };

  useEffect(() => {
    if (open) getOrder();
  }, [open, orderId]);

  React.useEffect(() => {
    if (approveOrderResponse.isSuccess) {
      getOrder();
    }
  }, [approveOrderResponse]);

  React.useEffect(() => {
    if (!isMountedRef.current) {
      setIsLoading(false);
    }

    if (isMountedRef.current) {
      if (response.isLoading) {
        setIsLoading(true);
      }

      isMountedRef.current = false;
    }

    if (response.isSuccess) {
      setOrderData(response.data);
    }
  }, [response]);

  return (
    <div className="order-drawer">
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <OrderSummary
            status={orderData?.status || ''}
            skuCount={orderData?.skucount?.toString() || ''}
            schemeSavings={getFormattedAmount(Number(orderData?.discount))}
            netOrderValue={getFormattedAmount(
              Number(orderData?.subTotalWithTax)
            )}
            tabs={Object.keys(tabs)}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
            onClose={onClose}
          />
          <div className="tab-container">
            <div className="selected-tab">{tabs[selectedTab]}</div>
          </div>
          {loggedInUserType !== 'distributor' &&
            orderData?.status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER && (
              <OrderActionButton
                handleApprove={handleApprove}
                handleReject={handleReject}
              />
            )}
        </>
      )}
    </div>
  );
};
