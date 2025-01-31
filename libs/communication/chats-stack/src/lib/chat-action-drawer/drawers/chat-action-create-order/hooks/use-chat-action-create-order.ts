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
import {
  getCurrentChannel,
  useParseImageToProductsMutation,
} from '@zonofi/seller-rtk-store';
import { useCart } from '@zonofi/seller-utilities';
import { SelectedProduct } from './interface';
import { getDocumentAsync } from '@zonofi/shared';
import { ReferenceImage } from '../components/uploaded-media-drawer/uploaded-media-drawer-body';

export interface FormattedProduct {
  id: string;
  title: string;
  category: string[];
  price: number;
  offer: null;
  discount: null;
}

export interface FileDetails {
  size: string;
  name: string;
  type: string;
}

interface CheckoutScreenData {
  showScreen: boolean;
  orderId: string;
  channelName: string;
  productsQuantity: string;
}

export const useChatActionCreateOrder = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const customerId = useAppSelector(getChatActionDrawer)?.channelId;
  const footerRef = useRef<HTMLDivElement>(null);
  // Close dropdown if clicked outside
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const orderSummary = useAppSelector(getCartSummary);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);
  const [imageUploadOpen, setImageUploadOpen] = useState<boolean>(false);
  const [fileDetails, setFileDetails] = useState<FileDetails>({
    size: '',
    name: '',
    type: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [referenceImages, setReferenceImages] = useState<ReferenceImage[]>([]);
  const [isFileError, setIsFileError] = useState<boolean>(false);

  const {
    callCartAPI,
    productsInCart,
    cartSummaryAPIResponse,
    cartAPIResponse,
    onDelete,
    onReplace,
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
  const [parseFileAPI, parseFileAPIResponse] =
    useParseImageToProductsMutation();
  const [checkoutScreenData, setCheckoutScreenData] =
    useState<CheckoutScreenData>({
      showScreen: false,
      orderId: '',
      channelName: '',
      productsQuantity: '',
    });

  const [tab, setTab] = React.useState(0);
  const [referenceTab, setReferenceTab] = React.useState<number>(0);
  const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] =
    useState(false);

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
    setCheckoutScreenData({
      showScreen: false,
      orderId: '',
      channelName: '',
      productsQuantity: '',
    });
  };
  const toggleMicrophonePopup = () => {
    setIsMicrophonePopupVisible(!isMicrophonePopupVisible);
  };
  const closeMicrophonePopup = () => {
    setIsMicrophonePopupVisible(false);
  };

  const tabs = useMemo(() => {
    if (campaignId) {
      return [
        {
          tabName: '',
          tabIcon: COMMS_SVGS.OrderNotepad,
          tabInfo: cartSummaryAPIResponse?.data?.totalSKUCount || '',
        },
        { tabName: 'Campaign', tabIcon: '' },
        { tabName: 'All Products', tabIcon: '' },
      ];
    }
    return [
      {
        tabName: '',
        tabIcon: COMMS_SVGS.OrderNotepad,
        tabInfo: cartSummaryAPIResponse?.data?.totalSKUCount || '',
      },
      { tabName: 'All Products', tabIcon: '' },
    ];
  }, [campaignId, cartSummaryAPIResponse]);

  const referenceTabs = useMemo(() => {
    return [
      { tabName: 'Images', tabIcon: '' },
      { tabName: 'Files', tabIcon: '' },
    ];
  }, []);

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
          }).then((checkoutRes) => {
            if ('data' in checkoutRes) {
              setCheckoutScreenData({
                showScreen: true,
                orderId:
                  checkoutRes?.data?.orders
                    ?.map((order) => order?.refOrderNumber || '')
                    .join(', ') || '',
                channelName: currentChannel?.channelName || '',
                productsQuantity:
                  cartSummaryAPIResponse.data?.totalSKUCount.toString() || '',
              });
            }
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
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        imageUploadOpen && setImageUploadOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageUploadOpen]);

  const onImageUploadSearch = () => {
    getDocumentAsync({ type: 'image/*' }).then((result) => {
      console.log(result);
      if (result) {
        const file = result?.output?.[0]?.file;
        setFileDetails(getFileSizeNameType(file));
        if (file && file.type.startsWith('image/')) {
          // Check if it's an image file
          const reader = new FileReader();

          reader.onload = () => {
            const formData = new FormData();
            formData.append('file', file);
            parseFileAPI({
              sellerWorkspaceId: workspaceId,
              workspaceId,
              body: formData,
            });
          };

          const refImage = {
            fileDetails: fileDetails,
            file: file,
          };

          setUploadedFiles((prevImages) => [...prevImages, file]);
          setReferenceImages((prevRefImages) => [...prevRefImages, refImage]);

          reader.readAsDataURL(file); // Read the file as a data URL
        } else {
          alert('Please select a valid image file.');
        }
      }
    });
  };

  const onImageUploadClick = () => {
    setImageUploadOpen(true);
  };

  const onCloseImageUpload = () => {
    setImageUploadOpen(false);
  };

  const getFileSizeNameType = (file: File | undefined) => {
    if (!file) {
      return {
        size: '',
        name: '',
        type: '',
      };
    }
    const size = file?.size;
    const sizeInKB = (size / 1024).toFixed(2);
    const sizeInMB = (size / (1024 * 1024)).toFixed(2);
    const sizeString =
      Number(sizeInMB) >= 1 ? `${sizeInMB} MB` : `${sizeInKB} KB`;
    const name =
      file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
    const type = (
      file.name.substring(file.name.lastIndexOf('.') + 1) || file.type
    ).toUpperCase();

    return {
      size: sizeString,
      name: name,
      type: type,
    };
  };

  useEffect(() => {
    if (
      checkoutOrderAPIResponse?.isSuccess ||
      editOrderResponse?.isSuccess ||
      addToCartAPIResponse?.isSuccess
    ) {
      callCartAPI({
        workspaceId,
        customerId: currentChannel?.customerId || '',
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [checkoutOrderAPIResponse, editOrderResponse, addToCartAPIResponse]);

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
    referenceTab,
    setReferenceTab,
    referenceTabs,
    isMicrophonePopupVisible,
    closeMicrophonePopup,
    toggleMicrophonePopup,
    onCloseDrawer,
    onCheckout,
    isCheckingOut,
    orderSummary,
    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onReplace,
    onChangeQuantity,
    editOrderResponse,
    addToCartAPIResponse,
    handleAddToCart,
    handleRemoveFromCart,
    handleChangeQuantity,
    campaignId,
    onImageUploadSearch,
    onImageUploadClick,
    onCloseImageUpload,
    imageUploadOpen,
    fileDetails,
    isFileError,
    uploadedFiles,
    referenceImages,
    footerRef,
    checkoutScreenData,
  };
};
