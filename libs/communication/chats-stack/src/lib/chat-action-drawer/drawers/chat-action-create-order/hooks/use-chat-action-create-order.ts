import {} from '@zonofi/seller-rtk-store';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getWorkspaceId,
  closeChatActionDrawer,
  dispatch,
  getCartSummary,
  getChatActionDrawer,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCheckoutOrdersMutation,
  useLazyGetCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';
import { useCart } from '@zonofi/seller-utilities';
import { SelectedProduct } from './interface';

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

export const useChatActionCreateOrder = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerId = useAppSelector(getChatActionDrawer)?.channelId;

  const inputRef = useRef<HTMLInputElement>(null);
  // Close dropdown if clicked outside
  const dropdownRef = useRef<HTMLDivElement>(null);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const orderSummary = useAppSelector(getCartSummary);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);

  const {
    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onChangeQuantity,
    editOrderResponse,
  } = useCart();

  const isOpen = actionDrawer?.open;
  const campaignId = actionDrawer?.entityId;

  const [getCartAPI, getCartAPIResponse] = useLazyGetCartQuery();
  const [checkoutOrderAPI, checkoutOrderAPIResponse] =
    useCheckoutOrdersMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const [tab, setTab] = React.useState(0);
  const [isSearchBoxVisible, setIsSearchBoxVisible] = useState(false);
  const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] =
    useState(false);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const toggleSearchBox = () => {
    setIsSearchBoxVisible(!isSearchBoxVisible);
  };
  const toggleMicrophonePopup = () => {
    setIsMicrophonePopupVisible(!isMicrophonePopupVisible);
  };
  const closeMicrophonePopup = () => {
    setIsMicrophonePopupVisible(false);
  };

  // dropdown
  const handleDropdownToggle = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const closeDropdown = () => {
    setIsDropdownVisible(false);
  };

  const tabs = useMemo(() => {
    if (campaignId) {
      return [
        { tabName: '', tabIcon: COMMS_SVGS.OrderNotepad },
        { tabName: 'Campaign', tabIcon: '' },
        { tabName: 'All Products', tabIcon: '' },
      ];
    }
    return [
      { tabName: '', tabIcon: COMMS_SVGS.OrderNotepad },
      { tabName: 'All Products', tabIcon: '' },
    ];
  }, [campaignId]);

  const onCheckout = () => {
    getCartAPI({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      },
    })
      ?.unwrap()
      ?.then((res) => {
        let poFileIds = res?.files?.map((i) => {
          return i?.id;
        });
        if (poFileIds && poFileIds?.length !== 0) {
          checkoutOrderAPI({
            customerId: currentChannel?.customerId || '',
            sellerWorkspaceId: selectedPrincipal?.sellerId,
            poFileIds: poFileIds,
          });
        }
      });
  };

  const isCheckingOut = useMemo(() => {
    return getCartAPIResponse?.isLoading || checkoutOrderAPIResponse?.isLoading;
  }, [getCartAPIResponse, checkoutOrderAPIResponse]);

  const handleAddToCart = (selectedProduct: SelectedProduct) => {
    addToCartAPI({
      body: {
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: workspaceId,
        source: 'whatsapp',
        lines: [
          {
            productVariantId: selectedProduct?.productVariantId,
            quantity: selectedProduct?.minOrderQty,
            operator: 'add',
          },
        ],
      },
      sellerWorkspaceId: workspaceId,
    });
  };

  const handleRemoveFromCart = (selectedProduct: SelectedProduct) => {
    const selectedLine: any = {
      quantity: selectedProduct?.qty,
      productVariantId: selectedProduct?.productVariantId,
      orderId: selectedProduct?.orderId,
    };
    onDelete(selectedLine, workspaceId, currentChannel?.customerId || '');
  };

  const handleChangeQuantity = (selectedProduct: SelectedProduct) => {
    const selectedLine: any = {
      quantity: selectedProduct?.qty,
      productVariantId: selectedProduct?.productVariantId,
      orderId: selectedProduct?.orderId,
    };
    onChangeQuantity(
      selectedLine,
      selectedProduct?.newQty || 0,
      workspaceId,
      currentChannel?.customerId || ''
    );
  };

  useEffect(() => {
    if (checkoutOrderAPIResponse?.isSuccess) {
      callCartAPI({
        workspaceId,
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [checkoutOrderAPIResponse]);

  useEffect(() => {
    if (isSearchBoxVisible && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchBoxVisible]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  useEffect(() => {
    if (
      (editOrderResponse.isSuccess || addToCartAPIResponse.isSuccess) &&
      currentChannel?.customerId
    ) {
      callCartAPI({
        workspaceId: selectedPrincipal?.sellerId,
        customerId: currentChannel?.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [editOrderResponse, addToCartAPIResponse]);

  useEffect(() => {
    if (campaignId) {
      setTab(1);
    }
  }, [campaignId]);

  return {
    isOpen,
    tabs,
    tab,
    setTab,
    isSearchBoxVisible,
    setIsSearchBoxVisible,
    toggleSearchBox,
    isMicrophonePopupVisible,
    closeMicrophonePopup,
    toggleMicrophonePopup,
    isDropdownVisible,
    dropdownRef,
    handleDropdownToggle,
    inputRef,
    onCloseDrawer,
    onCheckout,
    isCheckingOut,
    orderSummary,
    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onChangeQuantity,
    editOrderResponse,
    addToCartAPIResponse,
    handleAddToCart,
    handleRemoveFromCart,
    handleChangeQuantity,
    campaignId,
  };
};
