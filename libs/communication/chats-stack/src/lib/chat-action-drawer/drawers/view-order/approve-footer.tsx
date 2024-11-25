import { COMMS_SVGS } from '../../../assets';
import {
  DiscountType,
  UpdateOrderRequest,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useEditOrderMutation,
  useGetLoggedInUserType,
  useNotifyToBuyerMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
  OrderStatusEnum,
  MultiToastType,
  actionToastContent,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, SHARED_SVGS, colors, CustomSvg } from '@zonofi/shared';
import { OrderLevelDiscount } from '@zonofi/seller-design-system';
import _ from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import { OrderData, OrderDataLine } from './interface';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';

export interface OrderSummaryDetails {
  netOrderValue: number;
  schemeSavings: number;
  status: string;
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
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  // const [openDiscountPopup, setOpenDiscountPopup] = useState(false);

  const approveBtnRef = useRef(null);
  const notifyBtnRef = useRef(null);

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

  const [discountPopupOpen, setDiscountPopupOpen] = useState(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    console.log('click is happening', anchorEl);
    setAnchorEl(event.currentTarget);
    setDiscountPopupOpen(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setDiscountPopupOpen(false);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  const loggedInUserType = useGetLoggedInUserType();

  const isUserAllowedToEditDiscount =
    useGetIsUserPermitted(['sales_order_price_edit']) &&
    loggedInUserType !== 'distributor';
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
      {discountPopupOpen && (
        <OrderLevelDiscount
          openDiscountPopup={discountPopupOpen}
          orderValue={orderSummaryDetails?.netOrderValue}
          handleClose={handleClose}
          handleApplyDiscount={(payload) => {
            console.log(lineData, 'LINE DATA');
            //  setOpenDiscountPopup(false);
            setDiscountPopupOpen(false);
            editOrderInParentDrawer({
              workspaceId:
                selectedPrincipal?.principalWorkspaceId || workspaceId,
              body: {
                customerId: customerId,
                lines: [
                  {
                    productVariantId: lineData.lines[0]?.productVariantId,
                    quantity: lineData.lines[0]?.quantity,
                  },
                ],
                discount: payload.discount,
                discountType: payload.discountType,
                orderId: lineData.lines[0]?.orderId?.toString(),
              },
            });
          }}
          anchorEl={anchorEl}
          // orderValue={order}
          id={id}
        />
      )}
      <div style={{ paddingTop: 8 }}>
        {/* <span
            style={{
              ...theme.fontConfig.semiBold,
              color: theme.text.primary,
              ...grandientText,
            }}
            className="comms-font-size-heading-large"
          >
            {skuCount}
          </span> */}
        {/* <span
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
            }}
            className="comms-font-size-regular"
          >
            {'  '}
            {`Product${skuCount > 1 ? 's' : ''}`}
          </span> */}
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
              {`₹${orderSummaryDetails?.netOrderValue?.toLocaleString() || 0}`}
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
          <span style={{ lineHeight: '10px', paddingBottom: '5px' }}>
            {orderSummaryDetails.schemeSavings > 0 && (
              <span
                style={{
                  ...theme.fontConfig.regular,
                  color: '#2ABB7F',
                  fontWeight: 600,
                  fontSize: 12,
                  fontStyle: 'italic',
                }}
              >
                {`₹${orderSummaryDetails?.schemeSavings?.toLocaleString() || 0} 
                 Scheme Savings •`}
              </span>
            )}

            {isUserAllowedToEditDiscount && (
              <button
                style={{
                  color: '#0067FF',
                  ...theme.fontConfig.regular,

                  fontSize: 12,
                }}
                onClick={(e) => {
                  handleClick(e);
                  setDiscountPopupOpen(true);
                  //  setOpenDiscountPopup(true);
                }}
              >
                <img
                  src={SHARED_SVGS.PlusIcon}
                  style={{ marginRight: 2 }}
                  alt=""
                />
                Add discount
              </button>
            )}
          </span>
        </span>
      </div>
      <div className="button-container">
        {/* <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
        <COMMS_SVGS.CloseCross />
        Reject
      </button> */}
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
            {` Cancel Order`}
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
            onClick={handleApprove}
            ref={approveBtnRef}
            onKeyDown={(e) => keyboardHandler(-1, false, e, true)}
            className="comms-font-size-regular"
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
const grandientText: React.CSSProperties = {
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  MozBackgroundClip: 'text',
  lineHeight: '0.8',
  background: 'linear-gradient(76deg, #cc3334, #8546db, #2b9ad9)',
  // @ts-ignore
  '-webkit-background-clip': 'text',
  '-webkit-text-fill-color': 'transparent',
};
