import { COMMS_SVGS } from '../../../assets';
import {
  DiscountType,
  UpdateOrderRequest,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useGetLoggedInUserType,
  useNotifyToBuyerMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
  OrderStatusEnum,
  MultiToastType,
  actionToastContent,
  OrderDiscount,
  updateCurrentTooltipIndex,
  getIsJTBDTourActive,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, SHARED_SVGS, CustomSvg } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useRef } from 'react';
import { OrderData, OrderDataLine } from './interface';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';

export interface OrderSummaryDetails {
  netOrderValue: number;
  schemeSavings: number;
  status: string;
}

interface HandleDiscountPayload {
  discount: number;
  discountType: DiscountType;
}
interface ApproveFooterProps {
  skuCount: number;
  customerId: string;
  orderId: string;
  poFileId: string;
  onClose: () => void;
  notifyToBuyerFlag: boolean;
  highlightBtn: 'approve' | 'notify' | undefined;
  keyboardHandler: (
    itemIndex: number,
    jumpToFooter: boolean,
    e: any,
    toggleBtn: boolean
  ) => any;
  showNotify: boolean;
  orderSummaryDetails: OrderSummaryDetails;
  orderDiscountData?: OrderDiscount;
  lineData: OrderData;
  onSave: (updatedLine: OrderDataLine, isPriceUpdated?: boolean) => void;
  isZoAIScreen?: boolean;
  onOrderAccept?: (id: string) => void;
  onCancel: () => void;
  editOrderInParentDrawer: (data: UpdateOrderRequest) => void;
  showApproveOrderBtn: boolean;
  showCancelOrderBtn: boolean;
}

export const ApproveFooter: React.FC<ApproveFooterProps> = ({
  skuCount = 0,
  customerId,
  orderId,
  onClose,
  notifyToBuyerFlag,
  highlightBtn,
  keyboardHandler,
  showNotify,
  orderSummaryDetails,
  orderDiscountData,
  onSave,
  lineData,
  onOrderAccept,
  isZoAIScreen,
  editOrderInParentDrawer,
  poFileId,
  onCancel,
  showApproveOrderBtn,
  showCancelOrderBtn,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();

  const approveBtnRef = useRef<HTMLButtonElement>(null);
  const notifyBtnRef = useRef<HTMLButtonElement>(null);

  const handleApprove = () => {
    if (_.isNaN(Number(orderId))) {
      approvePo({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        customerId: customerId,
        poFileId: orderId?.toString(),
        status: OrderStatusEnum.APPROVED,
      });
    } else {
      approveOrder({
        workspaceId: workspaceId,
        body: [
          {
            orderId: Number(orderId),
            status: OrderStatusEnum.APPROVED,
          },
        ],
      });
    }
  };

  const handleNotifyToBuyer = () => {
    if (notifyToBuyerFlag) {
      notifyToBuyer({
        sellerWorkspaceId: workspaceId,
        poFileId: poFileId,
      });
    }
  };

  React.useEffect(() => {
    if (approveOrderResponse?.isSuccess || approvePoResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'approved',
        entity: 'order',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onOrderAccept && onOrderAccept(orderId?.toString());

      onClose();
    }
  }, [approveOrderResponse, approvePoResponse]);

  React.useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'notified',
        entity: 'buyer',
      });

      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      // if (!isZoAIScreen) {
      onClose();
      // }
    }
  }, [notifyToBuyerResponse]);

  useEffect(() => {
    if (highlightBtn === 'approve') {
      approveBtnRef?.current?.focus();
    } else if (highlightBtn === 'notify') {
      notifyBtnRef?.current?.focus();
    } else {
      approveBtnRef?.current?.blur();
      notifyBtnRef?.current?.blur();
    }
  }, [highlightBtn]);

  const loggedInUserType = useGetLoggedInUserType();

  const isUserAllowedToAcceptOrder = useGetIsUserPermitted([
    'sales_order_accept',
  ]);

  const getIsCancelDisabled = () => {
    if (
      orderSummaryDetails?.status === OrderStatusEnum.CANCELLED ||
      orderSummaryDetails?.status === OrderStatusEnum.BILLED ||
      orderSummaryDetails?.status === OrderStatusEnum.BILLED_ ||
      orderSummaryDetails?.status === OrderStatusEnum.DISPATCHED ||
      orderSummaryDetails?.status === OrderStatusEnum.DELIVERED ||
      orderSummaryDetails?.status === OrderStatusEnum.DELIVERED_
    ) {
      return true;
    } else if (loggedInUserType === 'distributor') {
      if (
        orderSummaryDetails?.status === OrderStatusEnum.DRAFT ||
        orderSummaryDetails?.status === OrderStatusEnum.ADDING_ITEMS ||
        orderSummaryDetails?.status === OrderStatusEnum.SUBMITTED ||
        orderSummaryDetails?.status === OrderStatusEnum.SUBMITTED_2 ||
        orderSummaryDetails?.status === OrderStatusEnum.SUBMITTED_BY_CFA ||
        orderSummaryDetails?.status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ||
        orderSummaryDetails?.status === OrderStatusEnum.SUBMITTED_BY_SALES ||
        orderSummaryDetails?.status === OrderStatusEnum.ORDER_SUBMITTED
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      return false;
    }
  };

  return (
    <footer>
      <div style={{ paddingTop: 8 }}>
        <span
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <span style={{}}>
            <span
              style={{
                ...theme.fontConfig.bold,
                color: theme.text.primary,

                fontSize: 14,
              }}
            >
              {getFormattedAmount(orderSummaryDetails?.netOrderValue ?? 0)}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                color: theme.text.primary,

                fontSize: 12,
                marginLeft: 4,
              }}
            >
              Net Order Value
            </span>
          </span>
          <span style={{ display: 'flex' }}>
            {orderSummaryDetails.schemeSavings > 0 && (
              <div>
                <span
                  style={{
                    ...theme.fontConfig.regular,
                    color: '#2ABB7F',
                    fontWeight: 600,
                    fontSize: 12,
                    fontStyle: 'italic',
                    marginRight: '8px',
                  }}
                >
                  {` Scheme Savings ${getFormattedAmount(
                    orderSummaryDetails?.schemeSavings || 0
                  )} `}
                </span>
                <span>|&nbsp;&nbsp;</span>
              </div>
            )}
          </span>
        </span>
      </div>
      <div className="button-container">
        {showCancelOrderBtn && (
          <button
            style={{
              backgroundColor: getIsCancelDisabled() ? '#999' : '#FCEBE7',
              color: getIsCancelDisabled() ? '#FFFFFF' : '#de3c12',
              borderRadius: 44,
              padding: 8,
              fontSize: 13.4,
              display: 'flex',
              alignItems: 'center',
              height: 34,
            }}
            onClick={() => {
              onCancel();
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS.RejectCross}
              colors={{
                fill: getIsCancelDisabled() ? '#FFFFFF' : '#de3c12',
              }}
              height={16}
              width={16}
            />
            {` Cancel `}
          </button>
        )}
        {showApproveOrderBtn && isUserAllowedToAcceptOrder && (
          <button
            style={{
              backgroundColor: 'rgb(52, 167, 232)',
              color: '#FFFFFF',
              borderRadius: 44,
              border: '1px solid rgb(52, 167, 232)',
              borderWidth: highlightBtn === 'approve' ? 2 : 1,
              padding: highlightBtn === 'approve' ? 7 : 8,
              boxShadow:
                highlightBtn === 'approve'
                  ? '#4481b4c2 0px 0px 10px 1px'
                  : 'none',
            }}
            onClick={() => {
              handleApprove();
              if (isJtbdTourActive) {
                dispatch(updateCurrentTooltipIndex(10));
              }
            }}
            ref={approveBtnRef}
            onKeyDown={(e) => keyboardHandler(-1, false, e, true)}
            className="comms-font-size-regular jtbd-order-checkout-button"
          >
            <COMMS_SVGS.DoneTick style={{ width: 16, height: 12 }} />
            Accept
          </button>
        )}
        {showNotify ? (
          <button
            style={{
              backgroundColor: notifyToBuyerFlag ? 'rgb(52, 167, 232)' : 'grey',
              borderRadius: 44,
              color: '#FFFFFF',
              cursor: notifyToBuyerFlag ? 'pointer' : 'not-allowed',
              border: notifyToBuyerFlag
                ? '1px solid rgb(52, 167, 232)'
                : '1px solid grey',
              borderWidth: highlightBtn === 'notify' ? 2 : 1,
              padding: highlightBtn === 'notify' ? 7 : 8,
              boxShadow:
                highlightBtn === 'notify'
                  ? '#4481b4c2 0px 0px 10px 1px'
                  : 'none',
            }}
            onClick={handleNotifyToBuyer}
            ref={notifyBtnRef}
            onKeyDown={(e) => keyboardHandler(-1, false, e, true)}
            className="comms-font-size-regular"
          >
            <COMMS_SVGS.SendIcon />
            Notify Buyer
          </button>
        ) : null}
      </div>
    </footer>
  );
};
