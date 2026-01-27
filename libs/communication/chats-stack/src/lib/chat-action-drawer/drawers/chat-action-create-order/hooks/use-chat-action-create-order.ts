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
  useParseFileMutation,
  usePublishToBotMutation,
  getUserInviteId,
  DiscountType,
  getCartModalState,
  getSelectedCustomerDetails,
  toggleCartModal,
  useUpdateOrderMutation,
  OrderStatusEnum,
  useCancelOrderMutation,
  showToast,
  ErrorVariants,
  updateSelectedMessage,
  getIsJTBDTourActive,
  getCurrentTooltipId,
  getCurrentTooltipIndex,
  updateCurrentTooltipIndex,
  updateChatActionDrawer,
  updateSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { getCurrentChannel } from '@zonofi/seller-rtk-store';
import {
  FileDetails,
  SelectedProduct,
  CheckoutScreenData,
  CurrentPage,
  FooterFocusedAction,
} from './interface';
import { getDocumentAsync } from '@zonofi/shared';
import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';
import { useGetOrderOrCartData } from './use-get-order-or-cart-data';
import { downloadOrder } from '@zonofi/commerce-orders-stack';
import { getFileFromMessage } from '@zonofi/chats-common';
import { ChatActionType } from '@zonofi/common';

export const useChatActionCreateOrder = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const footerRef = useRef<HTMLDivElement>(null);
  // Close dropdown if clicked outside
  const userInviteId = useAppSelector(getUserInviteId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const cartModalState = useAppSelector(getCartModalState);
  const orderSummary = useAppSelector(getCartSummary);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const { entityId: orderId, orderText, orderStatus } = actionDrawer;
  const [imageUploadOpen, setImageUploadOpen] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileDetails, setFileDetails] = useState<FileDetails>({
    size: '',
    name: '',
    type: '',
  });
  const [isFileError, setIsFileError] = useState<boolean>(false);
  const [checkoutScreenData, setCheckoutScreenData] =
    useState<CheckoutScreenData>({
      showScreen: false,
      orderId: '',
      channelName: '',
      productsQuantity: '',
      type: undefined,
    });

  const [tab, setTab] = useState(0);
  const [referenceTab, setReferenceTab] = useState<number>(0);
  const [isReferenceDrawerOpen, setIsReferenceDrawerOpen] =
    useState<boolean>(false);
  const [referenceFiles, setReferenceFiles] = useState<
    {
      url: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      parsedOutput: string;
    }[]
  >([]);
  const [isMicrophonePopupVisible, setIsMicrophonePopupVisible] =
    useState(false);
  const [triggerFooterKeyboardEvent, setTriggerFooterKeyboardEvents] =
    useState(false);
  const [footerFocusedAction, setFooterFocusedAction] =
    useState<FooterFocusedAction | null>(null);
  const campaignId = '';
  const [getCartAPI, getCartAPIResponse] = useLazyGetCartQuery();
  const [checkoutOrderAPI, checkoutOrderAPIResponse] =
    useCheckoutOrdersMutation();
  const [parseFileAPI, parseFileAPIResponse] = useParseFileMutation();
  const [publishToBotAPI, publishToBotAPIResponse] = usePublishToBotMutation();
  const [submitOrder, submitResponse] = useUpdateOrderMutation();
  const [cancelOrder, cancelOrderResponse] = useCancelOrderMutation();
  const [showCancelPopup, setShowCancelPopup] = useState(false);
  const [selectedPriceList, setSelectedPriceList] = useState<{
    id: string;
    name: string;
  }>({
    id: '',
    name: '',
  });
  const { error, file, loading } = getFileFromMessage();

  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    console.log('pathName', pathName);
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

  const communicationChannelId = useMemo(
    () =>
      [CurrentPage.GROUP_THREADS, CurrentPage.THREADS].includes(currentPage)
        ? currentChannel?.id
        : undefined,
    [currentChannel, currentPage]
  );

  const {
    callOrderOrCartAPI,
    productsInCart,
    cartSummaryAPIResponse,
    orderOrCartAPIResponse,
    onDelete,
    onReplace,
    onChangeQuantity,
    editOrderResponse,
    onApplyDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    addToCartAPIResponse,
    addToCartAPI,
    submittedOrderSummary,
    refOrderNumber,
    setIsFirstCall,
    onChangePrice,
    orderNotes,
    setOrderNotes,
    shippingAddress,
    otherDetails,
    updateDetails,
  } = useGetOrderOrCartData({ customerId });

  const isOpen = useMemo(
    () =>
      currentPage === CurrentPage.THREADS ||
      currentPage === CurrentPage.GROUP_THREADS
        ? actionDrawer?.open
        : [
              CurrentPage.SEARCH_AND_ADD_PRODUCT,
              CurrentPage.CUSTOMERS_PAGE,
            ].includes(currentPage)
          ? cartModalState || false
          : false,
    [actionDrawer, cartModalState, currentPage]
  );

  const tabs = useMemo(() => {
    if (campaignId) {
      return [
        {
          tabName: '',
          tabIcon: COMMS_SVGS.OrderNotepad,
          tabInfo:
            (orderId && orderStatus === 'SubmittedByCustomer'
              ? submittedOrderSummary
              : orderSummary
            )?.totalSKUCount || '',
        },
        { tabName: 'Campaign', tabIcon: '' },
        { tabName: 'All Products', tabIcon: '' },
      ];
    }
    return [
      {
        tabName: '',
        tabIcon: COMMS_SVGS.OrderNotepad,
        tabInfo:
          (orderId && orderStatus === 'SubmittedByCustomer'
            ? submittedOrderSummary
            : orderSummary
          )?.totalSKUCount || '',
      },
      { tabName: 'All Products', tabIcon: '' },
    ];
  }, [campaignId, orderSummary, orderId, orderStatus, submittedOrderSummary]);

  const referenceTabs = useMemo(() => {
    return [
      { tabName: 'Images', tabIcon: '' },
      { tabName: 'Files', tabIcon: '' },
      { tabName: 'Text', tabIcon: '' },
    ];
  }, []);

  const isCheckingOut = useMemo(() => {
    return (
      getCartAPIResponse?.isLoading ||
      checkoutOrderAPIResponse?.isLoading ||
      submitResponse?.isLoading
    );
  }, [getCartAPIResponse, checkoutOrderAPIResponse, submitResponse]);

  const isCancellingOrder = useMemo(() => {
    return cancelOrderResponse?.isLoading;
  }, [cancelOrderResponse]);

  const isUploadingFile = useMemo(() => {
    return (
      parseFileAPIResponse?.isLoading || publishToBotAPIResponse?.isLoading
    );
  }, [parseFileAPIResponse, publishToBotAPIResponse]);

  const applyingDiscount = useMemo(() => {
    return (
      (editOrderResponse?.originalArgs?.body?.discountType &&
        editOrderResponse?.isLoading) ||
      false
    );
  }, [editOrderResponse]);

  const onCloseDrawer = () => {
    setIsReferenceDrawerOpen(false);
    if (
      currentPage === CurrentPage.THREADS ||
      currentPage === CurrentPage.GROUP_THREADS
    ) {
      dispatch(closeChatActionDrawer());
      dispatch(
        updateSelectedMessage({
          action: null,
          isLoading: false,
          envelope: undefined,
        })
      );
    } else if (
      [CurrentPage.SEARCH_AND_ADD_PRODUCT, CurrentPage.CUSTOMERS_PAGE].includes(
        currentPage
      )
    ) {
      dispatch(toggleCartModal());
    }
    setIsFirstCall(true);
    setCheckoutScreenData({
      showScreen: false,
      orderId: '',
      channelName: '',
      productsQuantity: '',
      type: undefined,
    });
    dispatch(updateSelectedCustomerDetails({ id: '', name: '' }));
  };

  const toggleMicrophonePopup = () => {
    setIsMicrophonePopupVisible(!isMicrophonePopupVisible);
  };

  const closeMicrophonePopup = () => {
    setIsMicrophonePopupVisible(false);
  };

  const toggleClick = () => {
    setIsReferenceDrawerOpen(!isReferenceDrawerOpen);
  };

  const onCheckout = () => {
    if (orderId && orderStatus === 'SubmittedByCustomer') {
      submitOrder({
        workspaceId: selectedPrincipal?.sellerId,
        body: [
          {
            orderId: productsInCart?.[0]?.orderId,
            status: OrderStatusEnum.APPROVED,
          },
        ],
      }).then((res) => {
        if ('data' in res) {
          dispatch(
            showToast({
              message: `Order ${
                res?.data?.refOrderNumber || ''
              } Approved successfully`,
              type: ErrorVariants.SUCCESS,
              canDisplay: true,
              responseStatus: 'Success',
            })
          );
          onCloseDrawer();
        }
      });
    } else {
      getCartAPI({
        workspaceId: selectedPrincipal?.sellerId,
        params: {
          customerId: customerId || '',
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
              customerId: customerId || '',
              communicationChannelId: communicationChannelId || undefined,
              sellerWorkspaceId: selectedPrincipal?.sellerId,
              poFileIds: poFileIds,
            }).then((checkoutRes) => {
              if ('data' in checkoutRes) {
                dispatch(
                  showToast({
                    message: `Order ${
                      checkoutRes?.data?.orders
                        ?.map((order) => order?.refOrderNumber || '')
                        .join(', ') || ''
                    } Submitted successfully`,
                    type: ErrorVariants.SUCCESS,
                    canDisplay: true,
                    responseStatus: 'Success',
                  })
                );
                onCloseDrawer();
              }
            });
          }
        });
    }
    if (
      isJTBDTourActive &&
      currentTooltipId === 'manage-accept-order' &&
      currentTooltipIndex === 2
    ) {
      dispatch(updateCurrentTooltipIndex(10));
    }
  };
  const onCancelConfirmation = () => {
    setShowCancelPopup(true);
  };
  const onCancel = () => {
    cancelOrder({
      workspaceId: selectedPrincipal?.sellerId,
      customerId: customerId || '',
      orderId: productsInCart?.[0]?.orderId,
      sellerWorkspaceId: selectedPrincipal?.sellerId,
    });
  };

  const handleAddToCart = (selectedProduct: SelectedProduct) => {
    if (orderId && orderStatus === 'SubmittedByCustomer') {
      handleChangeQuantity({
        ...selectedProduct,
        newQty: selectedProduct?.minOrderQty,
        orderId: Number(productsInCart?.[0]?.orderId),
      });
    } else {
      addToCartAPI({
        body: {
          customerId: customerId || '',
          communicationChannelId: communicationChannelId || undefined,
          sellerWorkspaceId: workspaceId,
          source: 'whatsapp',
          lines: [
            {
              productVariantId: selectedProduct?.productVariantId,
              quantity: selectedProduct?.minOrderQty,
              operator: 'add',
            },
          ],
          ...(selectedProduct?.priceListId
            ? { priceListId: selectedProduct?.priceListId }
            : {}),
        },
        sellerWorkspaceId: workspaceId,
      });
    }
  };

  const handleRemoveFromCart = (selectedProduct: SelectedProduct) => {
    const selectedLine: any = {
      quantity: selectedProduct?.qty,
      productVariantId: selectedProduct?.productVariantId,
      orderId: selectedProduct?.orderId,
    };
    onDelete(selectedLine, workspaceId, customerId || '');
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
      customerId || '',
      undefined,
      selectedProduct?.priceListId
    );
  };
  const handleDownloadXLSX = () => {
    downloadOrder({
      customerId: customerId || '',
      downloadtype: 'XLSX',
      orderId: productsInCart?.[0]?.orderId?.toString() || '',
      workspaceId,
      poFileId: productsInCart?.[0]?.poFileId?.toString() || '',
      type: 'sheet',
    });
  };
  const onUploadSelectedFile = (file?: File) => {
    const selectedFile = file ?? uploadedFile;
    console.log('==========> uploadedFile: ', selectedFile);
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);

      if (!selectedFile?.type?.toLowerCase()?.includes('csv')) {
        console.log('parse and create order');
        parseFileAPI({
          sellerWorkspaceId: workspaceId,
          body: formData,
        })
          .unwrap()
          .then((response: any) => {
            console.log(response);

            const activity = {
              type: 'create',
              intent: 'order',
              conversation: { id: uuidv4() },
              channelId: currentChannel?.id,
              inviteId: customerId,
              workspaceId: workspaceId,
              sellerInviteId: userInviteId,
              text: response,
            };

            formData.append('activity', JSON.stringify(activity));
            publishToBotAPI({
              body: { formData: formData, sellerWorkspaceId: workspaceId },
            })
              .unwrap()
              .then((res: any) => {
                console.log(res);
                setFileDetails({
                  size: '',
                  name: '',
                  type: '',
                });
                setImageUploadOpen(false);
                callOrderOrCartAPI();
              })
              .catch((err) => {
                console.log(err);
              });
          });
      } else {
        console.log('no parse and create order');
        const activity = {
          type: 'create',
          intent: 'order',
          conversation: { id: uuidv4() },
          channelId: currentChannel?.id,
          inviteId: customerId,
          workspaceId: workspaceId,
          sellerInviteId: userInviteId,
        };

        formData.append('activity', JSON.stringify(activity));
        publishToBotAPI({
          body: { formData: formData, sellerWorkspaceId: workspaceId },
        })
          .unwrap()
          .then((res: any) => {
            console.log(res);
            setFileDetails({
              size: '',
              name: '',
              type: '',
            });
            setImageUploadOpen(false);
            callOrderOrCartAPI();
          })
          .catch((err) => {
            console.log(err);
          });
      }
    }
  };

  const onCancelUpload = () => {
    setUploadedFile(undefined);
    setFileDetails({
      name: '',
      size: '',
      type: '',
    });
  };

  const onImageUploadSearch = () => {
    const allowedExtensions = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
      'image/*',
      'application/pdf',
    ];

    const fileTypesAllowed = {
      type: allowedExtensions?.join(','),
      multiple: false,
    };
    getDocumentAsync(fileTypesAllowed).then((result) => {
      console.log(result);
      if (result) {
        const file = result?.output?.[0]?.file;
        setFileDetails(getFileSizeNameType(file));
        setUploadedFile(file);
        console.log('uploaded file: ', file);
      }
    });
  };

  const onImageUploadClick = () => {
    setImageUploadOpen(true);
  };

  const onCloseImageUpload = () => {
    setImageUploadOpen(false);
    setFileDetails({
      size: '',
      name: '',
      type: '',
    });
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

  const onApplyLineLevelDiscount = (
    discount: number,
    discountType: DiscountType,
    selectedProduct: any
  ) => {
    const selectedLine: any = {
      quantity: selectedProduct?.quantity,
      productVariantId: selectedProduct?.productVariantId,
      orderId: selectedProduct?.orderId,
    };
    onApplyDiscount(
      selectedLine,
      workspaceId,
      customerId || '',
      discount,
      discountType,
      false
    );
  };

  const onApplyOrderLevelDiscount = (
    discount: number,
    discountType: DiscountType
  ) => {
    const selectedLine: any = {
      quantity: productsInCart?.[0]?.quantity,
      productVariantId: productsInCart?.[0]?.productVariantId,
      orderId: productsInCart?.[0]?.orderId,
    };
    onApplyDiscount(
      selectedLine,
      workspaceId,
      customerId || '',
      discount,
      discountType,
      true
    );
  };

  useEffect(() => {
    if (workspaceId) {
      if (orderText) {
        const activity = {
          type: 'create',
          intent: 'order',
          conversation: { id: uuidv4() },
          channelId: currentChannel?.id,
          inviteId: customerId,
          workspaceId: workspaceId,
          sellerInviteId: userInviteId,
          text: orderText,
        };
        const formData = new FormData();
        formData.append('activity', JSON.stringify(activity));
        publishToBotAPI({
          body: { formData: formData, sellerWorkspaceId: workspaceId },
        })
          .unwrap()
          .then((res: any) => {
            dispatch(
              updateChatActionDrawer({
                open: true,
                type: ChatActionType.CREATE_ORDER,
                customerId: customerId || actionDrawer?.customerId,
                orderText: undefined,
              })
            );
          });
      } else {
        callOrderOrCartAPI();
      }
    }
  }, [workspaceId]);

  useEffect(() => {
    if (publishToBotAPIResponse?.isSuccess) {
      callOrderOrCartAPI();
    }
  }, [publishToBotAPIResponse]);

  useEffect(() => {
    if (error) {
      setIsFileError(true);
    } else {
      setIsFileError(false);
    }
    if (file) {
      const fileInfo = getFileSizeNameType(file);
      setFileDetails(fileInfo);
      setUploadedFile(file);
      onUploadSelectedFile(file);
      setImageUploadOpen(true);
    }
  }, [file]);

  useEffect(() => {
    if (
      checkoutOrderAPIResponse?.isSuccess ||
      editOrderResponse?.isSuccess ||
      addToCartAPIResponse?.isSuccess
    ) {
      callOrderOrCartAPI();
    }
  }, [checkoutOrderAPIResponse, editOrderResponse, addToCartAPIResponse]);

  useEffect(() => {
    if (campaignId) {
      setTab(1);
    }
  }, [campaignId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        if (orderSummary?.totalSKUCount === 0) return;
        onCheckout();
      }
      if (event.key === 'Escape') {
        if (imageUploadOpen) {
          setImageUploadOpen(false);
        } else {
          onCloseDrawer();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageUploadOpen]);

  useEffect(() => {
    if (orderOrCartAPIResponse?.isSuccess) {
      if (
        orderOrCartAPIResponse?.data &&
        'files' in orderOrCartAPIResponse.data &&
        orderOrCartAPIResponse?.data?.files?.length > 0
      ) {
        let imgs: {
          url: string;
          filename: string;
          uploadeddate: string;
          uploadedby: string;
          parsedOutput: string;
        }[] = [];
        orderOrCartAPIResponse?.data?.files?.forEach((i) => {
          if (i?.orderSourceFiles) {
            imgs = imgs.concat((i?.orderSourceFiles as any) || []);
          }
        });
        console.log('imgs: ', imgs);
        setReferenceFiles(imgs);
      } else if (
        orderOrCartAPIResponse?.data &&
        'orderSourceFiles' in orderOrCartAPIResponse.data &&
        orderOrCartAPIResponse?.data?.orderSourceFiles &&
        orderOrCartAPIResponse?.data?.orderSourceFiles?.length > 0
      ) {
        const imgs: {
          url: string;
          filename: string;
          uploadeddate: string;
          uploadedby: string;
          parsedOutput: string;
        }[] = [];
        orderOrCartAPIResponse?.data?.orderSourceFiles?.forEach((i) => {
          imgs.push(i);
        });
        setReferenceFiles(imgs);
      } else {
        setReferenceFiles([]);
      }
      if (
        orderOrCartAPIResponse?.data &&
        'priceListId' in orderOrCartAPIResponse.data
      ) {
        setSelectedPriceList({
          id: orderOrCartAPIResponse?.data?.priceListId || '',
          name: orderOrCartAPIResponse?.data?.priceListName || '',
        });
      }
    }
  }, [orderOrCartAPIResponse]);

  useEffect(() => {
    if (cancelOrderResponse?.isSuccess) {
      dispatch(
        showToast({
          message: `Order Cancelled successfully`,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
      setShowCancelPopup(false);
      onCloseDrawer();
    }
  }, [cancelOrderResponse]);

  return {
    isOpen,
    tabs,
    tab,
    setTab,
    referenceTab,
    setReferenceTab,
    referenceTabs,
    isReferenceDrawerOpen,
    toggleClick,
    referenceFiles,
    isMicrophonePopupVisible,
    closeMicrophonePopup,
    toggleMicrophonePopup,
    onCloseDrawer,
    onCheckout,
    isCheckingOut,
    orderSummary:
      orderId && orderStatus === 'SubmittedByCustomer'
        ? submittedOrderSummary
        : orderSummary,
    callCartAPI: callOrderOrCartAPI,
    productsInCart,
    cartAPIResponse: orderOrCartAPIResponse,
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
    footerRef,
    checkoutScreenData,
    onUploadSelectedFile,
    onCancelUpload,
    isUploadingFile,
    onApplyOrderLevelDiscount,
    onApplyLineLevelDiscount,
    applyingDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    triggerFooterKeyboardEvent,
    footerFocusedAction,
    setTriggerFooterKeyboardEvents,
    setFooterFocusedAction,
    refOrderNumber,
    onCancel,
    isCancellingOrder,
    onCancelConfirmation,
    showCancelPopup,
    setShowCancelPopup,
    onChangePrice,
    handleDownloadXLSX,
    orderNotes,
    setOrderNotes,
    shippingAddress,
    updateDetails,
    otherDetails,
    isPublishingToBot:
      publishToBotAPIResponse?.isLoading ||
      parseFileAPIResponse?.isLoading ||
      loading,
    selectedPriceList,
    setSelectedPriceList,
  };
};
