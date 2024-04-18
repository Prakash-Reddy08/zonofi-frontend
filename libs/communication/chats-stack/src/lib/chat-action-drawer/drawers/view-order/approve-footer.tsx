import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useNotifyToBuyerMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
} from '@zonofi/seller-rtk-store';
import {
  MultiToastType,
  OrderStatusEnum,
  ThemeContext,
  actionToastContent,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';

interface ApproveFooterProps {
  skuCount: number;
  customerId: string;
  orderId: string;
  onClose: () => void;
  notifyToBuyerFlag: boolean;
}

export const ApproveFooter: React.FC<ApproveFooterProps> = ({
  skuCount = 0,
  customerId,
  orderId,
  onClose,
  notifyToBuyerFlag,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();

  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();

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
      if (_.isNaN(Number(orderId))) {
        notifyToBuyer({
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId || workspaceId,
          poFileId: orderId?.toString(),
        });
      } else {
        notifyToBuyer({
          sellerWorkspaceId: workspaceId,
          poFileId: orderId?.toString(),
        });
      }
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
      onClose();
    }
  }, [notifyToBuyerResponse]);

  return (
    <footer>
      <div>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            ...grandientText,
          }}
          className="comms-font-size-heading-large"
        >
          {skuCount}
        </span>
        <span
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
          }}
          className="comms-font-size-regular"
        >
          {'  '}
          {`Product${skuCount > 1 ? 's' : ''}`}
        </span>
      </div>
      <div className="button-container">
        {/* <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
        <COMMS_SVGS.CloseCross />
        Reject
      </button> */}
        <button
          style={{
            backgroundColor: 'white',
            color: '#4481B4',
            borderRadius: 16,
            border: '2px solid #4481B4',
          }}
          onClick={handleApprove}
          className="comms-font-size-regular"
        >
          <COMMS_SVGS.DoneTick style={{ width: 16, height: 12 }} />
          Approve
        </button>
        <button
          style={{
            backgroundColor: notifyToBuyerFlag ? '#4481B4' : 'grey',
            borderRadius: 16,
            color: '#FFFFFF',
            cursor: notifyToBuyerFlag ? 'pointer' : 'not-allowed',
            border: notifyToBuyerFlag ? '2px solid #4481B4' : '2px solid grey',
          }}
          onClick={handleNotifyToBuyer}
          className="comms-font-size-regular"
        >
          <COMMS_SVGS.SendIcon />
          Notify Buyer
        </button>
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
