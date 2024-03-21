import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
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
}

export const ApproveFooter: React.FC<ApproveFooterProps> = ({
  skuCount = 0,
  customerId,
  orderId,
  onClose,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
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

  return (
    <footer>
      <div>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            ...grandientText,
          }}
        >
          {skuCount}
        </span>
        <span
          style={{
            ...theme.fontConfig.regular,
            color: theme.text.primary,
          }}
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
          style={{ backgroundColor: '#4481B4', color: '#FFFFFF' }}
          onClick={handleApprove}
        >
          <COMMS_SVGS.DoneTick />
          Approve
        </button>
      </div>
    </footer>
  );
};
const grandientText: React.CSSProperties = {
  fontSize: 28,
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
