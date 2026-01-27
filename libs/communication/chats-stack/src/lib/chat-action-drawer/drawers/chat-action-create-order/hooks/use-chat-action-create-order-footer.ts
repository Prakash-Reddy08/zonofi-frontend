import {
  getChatActionDrawer,
  getCurrentChannel,
  getIsJTBDTourActive,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  OrderStatusEnum,
  PoFile,
  useAppSelector,
  useLazyGetCartQuery,
  useNotifyToBuyerMutation,
  useUpdatePoFileMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CurrentPage, FooterFocusedAction } from './interface';
import { PopupActions } from 'reactjs-popup/dist/types';
import { triggerToastMessage } from '../utils/utils';
import { useOuterClick } from '@zonofi/shared';

interface ChatActionCreateOrderFooterProps {
  cartAPIResponse: ReturnType<typeof useLazyGetCartQuery>[1];
  callCartAPI: (val: any) => void;
  setFooterFocusedAction: (val: FooterFocusedAction | null) => void;
}
export const useChatActionCreateOrderFooter = ({
  cartAPIResponse,
  callCartAPI,
  setFooterFocusedAction,
}: ChatActionCreateOrderFooterProps) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isJtbdTourActive = useAppSelector(getIsJTBDTourActive);
  const { entityId: orderId, orderStatus } = actionDrawer;
  const popupRef = useOuterClick(() => {
    if (isPopupOpen) {
      setIsPopupOpen(false);
    }
  });

  const [updatePOFileAPI, updatePOFileAPIResponse] = useUpdatePoFileMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();

  const [discountInputValue, setDiscountInputVaue] = useState<number>();
  const [discountType, setDiscountType] = useState<'percent' | 'direct'>(
    'percent'
  );
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [addPoNumber, setAddPoNumber] = useState(false);
  const [newPoNumber, setNewPoNumber] = useState('');

  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    if (pathName.includes('customers/manual'))
      return CurrentPage.SEARCH_AND_ADD_PRODUCT;
    if (pathName.includes('/customers')) {
      return CurrentPage.CUSTOMERS_PAGE;
    }
    if (pathName.includes('/groups')) {
      return CurrentPage.GROUP_THREADS;
    }
    return CurrentPage.THREADS;
  }, []);

  const isDraftOrder = useMemo(() => {
    return [
      OrderStatusEnum.ORDER_CREATED,
      OrderStatusEnum.ADDING_ITEMS,
      OrderStatusEnum.DRAFT,
    ].includes(cartAPIResponse?.data?.files?.[0]?.status || '');
  }, [cartAPIResponse]);

  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId || actionDrawer?.customerId
        : [
              CurrentPage.SEARCH_AND_ADD_PRODUCT,
              CurrentPage.CUSTOMERS_PAGE,
              CurrentPage.GROUP_THREADS,
            ].includes(currentPage)
          ? selectedCustomer?.id
          : '',
    [actionDrawer, currentChannel, currentPage, selectedCustomer]
  );

  const poFileId = useMemo(
    () =>
      orderId && orderStatus === 'SubmittedByCustomer'
        ? cartAPIResponse?.data?.pofileId
        : cartAPIResponse?.data?.files?.[0]?.id,
    [cartAPIResponse, orderId, orderStatus]
  );

  const handleUpdatePONumber = (newPoNumber: string) => {
    updatePOFileAPI({
      body: {
        poNumber: newPoNumber,
        customerId: customerId || '',
        workpsaceId: currentChannel?.workspaceId || '',
        poFileId: poFileId,
      },
      inviteId: selectedPrincipal.sellerId,
      fetchPoDetails: false,
    });
  };

  const handleNotifyToBuyer = () => {
    notifyToBuyer({
      sellerWorkspaceId: currentChannel?.workspaceId || '',
      poFileId: poFileId,
    });
  };

  const currentPoNumber = useMemo(
    () =>
      orderId && orderStatus === 'SubmittedByCustomer'
        ? cartAPIResponse?.data?.poNumber
        : cartAPIResponse?.data?.files?.find(
            (file: PoFile) => file?.number && file?.number.trim()
          )?.number,
    [cartAPIResponse, orderId, orderStatus]
  );
  const onPopupClose = () => {
    setIsPopupOpen(false);
  };

  useEffect(() => {
    setNewPoNumber(currentPoNumber || '');
  }, [currentPoNumber]);

  useEffect(() => {
    if (updatePOFileAPIResponse?.isSuccess) {
      callCartAPI({
        workspaceId: currentChannel?.workspaceId,
        customerId: customerId,
        sellerWorkspaceId: currentChannel?.workspaceId,
      });
      setAddPoNumber(false);
      if (updatePOFileAPIResponse?.originalArgs?.body?.poNumber === '') {
        setFooterFocusedAction(FooterFocusedAction.ADD_PO_NUMBER);
      } else {
        setFooterFocusedAction(FooterFocusedAction.MODIFY_PO_NUMBER);
      }
    }
  }, [updatePOFileAPIResponse]);

  useEffect(() => {
    if (notifyToBuyerResponse.isSuccess) {
      triggerToastMessage({
        message: 'Successfully sent draft order!',
        type: 'success',
      });
    }
  }, [notifyToBuyerResponse]);

  return {
    isJtbdTourActive,
    discountInputValue,
    setDiscountInputVaue,
    discountType,
    setDiscountType,
    isPopupOpen,
    setIsPopupOpen,
    addPoNumber,
    setAddPoNumber,
    newPoNumber,
    setNewPoNumber,
    handleUpdatePONumber,
    currentPoNumber,
    updatePOFileAPIResponse,
    poFileId,
    onPopupClose,
    popupRef,
    orderStatus,
    isDraftOrder,
    handleNotifyToBuyer,
  };
};
