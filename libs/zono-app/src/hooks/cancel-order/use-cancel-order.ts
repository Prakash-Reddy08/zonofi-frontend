import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useCancelOrderMutation,
} from '@zonofi/seller-rtk-store';
import React, { useCallback, useRef } from 'react';
import { Strings } from '../../constants';

// Define the types for the modal props and button actions
interface ModalButton {
  text: string;
  onPress: () => void | Promise<void>;
}

interface Params {
  customerId: string;
  orderId: number;
  onSuccess: () => void;
  onClose: () => void;
}

interface CancelOrderResult {
  headerText: string;
  bodyText: string;
  primaryBtn: ModalButton;
  secondaryBtn: ModalButton;
  isLoading: boolean;
  isError: boolean;
}

export const useCancelOrder = ({
  orderId,
  customerId,
  onSuccess,
  onClose,
}: Params): CancelOrderResult => {
  const workpsaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  // api
  const [cancelOrder, cancelOrderRes] = useCancelOrderMutation();
  const [isError, setIsError] = React.useState(false);
  const modalRef = useRef<BottomSheetModal>(null);

  const onCancelOrder = useCallback(() => {
    cancelOrder({
      workspaceId: workpsaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workpsaceId,
      orderId,
      customerId,
    });
  }, [workpsaceId, selectedPrincipal, orderId, customerId, cancelOrder]);

  React.useEffect(() => {
    if (cancelOrderRes.isSuccess && !cancelOrderRes.isLoading) {
      onSuccess();
      onClose();
    } else if (cancelOrderRes.isError) {
      setIsError(true);
      setTimeout(() => {
        setIsError(false);
        onClose();
      }, 2000);
    }
  }, [cancelOrderRes]);

  return {
    headerText: Strings.CANCEL_ORDER,
    bodyText: isError ? 'Failed to cancel order' : Strings.CANCEL_ORDER_TXT,
    primaryBtn: {
      text: Strings.CANCEL_ORDER,
      onPress: onCancelOrder,
    },
    secondaryBtn: {
      text: Strings.CLOSE,
      onPress: onClose,
    },
    isLoading: cancelOrderRes.isLoading,
    isError: isError,
  };
};
