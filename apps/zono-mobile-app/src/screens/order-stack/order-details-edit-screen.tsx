import { FlashList } from '@shopify/flash-list/src';
import { getFormattedAmount } from '@zonofi/common';
import {
  ComOrderData,
  ComOrderDataLine,
  ErrorVariants,
  OrderImportSourceEnum,
  OrderStatusEnum,
  OrderedUserType,
  ProductVariants,
  SuccessOrderModalType,
  TrackEventType,
  UpdatedLine,
  closeChatActionDrawer,
  dispatch,
  extractDataFromOrder,
  extractDataFromPO,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  updateReOrderProductList,
  updateReorderCustomerId,
  updateSuccesOrderModal,
  useAppSelector,
  useCheckoutOrdersMutation,
  useGetLoggedInUserType,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdateDiscountAndPriceOrderMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
  useUpdateQtyOrRemapOrderMutation,
} from '@zonofi/seller-rtk-store';
import {
  AddProductToOrderModalType,
  DiscountType,
  ListShimmerLoader,
  MoreOptionTootlip,
  OrderDetailSummaryCard,
  OrderDetailsEditModalGroup,
  OrderDetailsEditModalGroupRefObject,
  OrderDetailsFooter,
  OrderDiscountLevel,
  OrderEditActionType,
  ProductEditCard,
  SVGS,
  Strings,
  Text,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  getFormattedNumber,
  getOrderStatus,
  globalStyles,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import { isEmpty, isNull, isUndefined } from 'lodash';
import moment from 'moment';
import React, { useMemo } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { OrderStackNavProps } from '@zonofi/zono-app';

export const OrderDetailsEditScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ navigation, route }) => {
  // route params
  const {
    orderId,
    fromDaybook: isDaybook,
    customerId: routeCustomerId,
    fromCreateOrder: isCreateOrderFlow,
  } = route.params || {};
  const isPOFile = React.useMemo(() => isNaN(Number(orderId)), [orderId]);

  // apis
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [replaceOrderLine, replaceOrderLineResponse] =
    useUpdateQtyOrRemapOrderMutation();
  const [replaceOrderLine2] = useUpdateQtyOrRemapOrderMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  // ref
  const orderDetailsEditModalGroupRef =
    React.useRef<OrderDetailsEditModalGroupRefObject>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showStatusHistory();
  }, []);
  const handleReorderModalPress = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showReorderModal();
  }, []);
  const showInvoiceDownloadModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showDownloadModal();
  }, []);
  const showAddProductModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showAddProductModal();
  }, []);
  const showDiscountModal = () => {
    orderDetailsEditModalGroupRef?.current?.showDiscountModal();
  };
  const showOrderLineDetailModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderLineDetailModal();
  };
  const showOrderSummaryModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderSummaryModal();
  };
  const showOrderTagModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderTagModal();
  };
  const showCancelOrderModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showCancelOrderModal();
  }, []);
  // local, redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const customerId = selectedPrincipal?.inviteId || routeCustomerId || '';

  const data: ComOrderData = React.useMemo(() => {
    if (!isPOFile) {
      return extractDataFromOrder(orderResponse?.data);
    }
    return extractDataFromPO(poFileResponse?.data);
  }, [isPOFile, orderResponse, poFileResponse]);

  const [editLines, setEditLines] = React.useState<ComOrderDataLine[]>(
    data?.lines || []
  );
  const [orderDetailsSummary, setOrderDetailsSummary] =
    React.useState<ComOrderData>(data);
  const [modalType, setModalType] = React.useState<AddProductToOrderModalType>(
    AddProductToOrderModalType.ADD_PRODUCT
  );
  const [orderDiscountType, setOrderDiscountType] =
    React.useState<OrderDiscountLevel>(OrderDiscountLevel.ITEM);
  const [selectedLine, setSelectedLine] = React.useState<ComOrderDataLine>();
  const isDistributor = useGetLoggedInUserType() === 'distributor';
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const isUserAllowedToEditOrder = useGetIsUserPermitted(['order_write']);
  const isUserAllowedToAcceptOrder = useGetIsUserPermitted([
    'sales_order_accept',
  ]);

  const subHeaderText = React.useMemo(() => {
    const todayDate = moment().format('DD-MM-YYYY');
    const currentDate = moment(orderDetailsSummary?.createdDate).format(
      'DD-MM-YYYY'
    );

    return orderDetailsSummary?.createdDate
      ? `${todayDate === currentDate ? 'Today - ' : ''} ${moment(
          orderDetailsSummary.createdDate
        ).format('Do MMMM hh:mm A')}`
      : '';
  }, [orderDetailsSummary?.createdDate]);

  const allowEdit = React.useMemo(() => {
    if (isDistributor) {
      return (
        ([OrderStatusEnum.ADDING_ITEMS] as string[]).includes(data?.status) ||
        (([OrderStatusEnum.SUBMITTED_2] as string[]).includes(data?.status) &&
          (data?.userType === OrderedUserType.CUSTOMER ||
            data?.userType === OrderedUserType.CUSTOMER_2 ||
            data?.userType === OrderedUserType.SALES))
      );
    }
    if (
      [OrderStatusEnum.ADDING_ITEMS, OrderStatusEnum.SUBMITTED_2].includes(
        data?.status as OrderStatusEnum
      )
    ) {
      return isUserAllowedToEditOrder;
    }

    return false;
  }, [isDistributor, data?.status, data?.userType, isUserAllowedToEditOrder]);

  const isSubmitOrder = React.useMemo(
    () =>
      (!isDistributor ||
        data?.userType === OrderedUserType.CUSTOMER ||
        data?.userType === OrderedUserType.CUSTOMER_2) &&
      !isUserAllowedToAcceptOrder &&
      isUserAllowedToEditOrder &&
      data?.status === OrderStatusEnum.ADDING_ITEMS,
    [
      data?.status,
      data?.userType,
      isDistributor,
      isUserAllowedToEditOrder,
      isUserAllowedToAcceptOrder,
    ]
  );

  const isAcceptOrder = React.useMemo(
    () =>
      !isDistributor &&
      isUserAllowedToAcceptOrder &&
      [OrderStatusEnum.ADDING_ITEMS, OrderStatusEnum.SUBMITTED_2].includes(
        data?.status as OrderStatusEnum
      ),
    [data?.status, isDistributor, isUserAllowedToAcceptOrder]
  );

  const isSuccessButtonLoading = React.useMemo(
    () =>
      checkoutResponse.isLoading ||
      approvePoResponse.isLoading ||
      approveOrderResponse.isLoading,
    [checkoutResponse, approvePoResponse, approveOrderResponse]
  );

  const isCancelOrder = React.useMemo(() => {
    if (isDistributor) {
      if (
        data?.userType !== OrderedUserType.CUSTOMER &&
        data?.userType !== OrderedUserType.CUSTOMER_2 &&
        data?.status
          ?.toLowerCase()
          ?.includes(OrderStatusEnum.SUBMITTED.toLowerCase())
      ) {
        return true;
      }
    } else if (
      data?.status
        ?.toLowerCase()
        ?.includes(OrderStatusEnum.SUBMITTED.toLowerCase()) ||
      data?.status
        ?.toLowerCase()
        ?.includes(OrderStatusEnum.APPROVED.toLowerCase())
    ) {
      return isUserAllowedToEditOrder;
    }

    return false;
  }, [isDistributor, isUserAllowedToEditOrder, data]);

  const isRenderFooter = React.useMemo(
    () => isCancelOrder || isSubmitOrder || isAcceptOrder,
    [isCancelOrder, isSubmitOrder, isAcceptOrder]
  );

  const isLoading = React.useMemo(() => {
    if (!isPOFile) {
      return orderResponse.isLoading || orderResponse.isUninitialized;
    }
    return poFileResponse.isLoading || poFileResponse.isUninitialized;
  }, [orderResponse, poFileResponse]);

  const currentOrderId = useMemo(() => {
    if (!isPOFile) return orderId;
    else {
      const { lines = [] } = orderDetailsSummary || {};
      const mappedLines = lines.filter(({ orderId }) => !isUndefined(orderId));
      return mappedLines?.[0]?.orderId?.toString() || '';
    }
  }, [isPOFile, orderDetailsSummary, orderId]);

  const moreOptionActionItems = React.useMemo(
    () => [
      {
        text: Strings.ORDER_STATUS,
        onPress: () => {
          setMoreOptionsOpen(false);
          handlePresentModalPress();
        },
        icon: <SVGS.OrderStatus />,
        eventType: TrackEventType.CLICKS_ORDER_STATUS,
      },
      ...(currentOrderId
        ? [
            {
              text: Strings.DOWNLOAD,
              onPress: () => {
                setMoreOptionsOpen(false);
                showInvoiceDownloadModal();
              },
              icon: <SVGS.DownloadArrow />,
              eventType: TrackEventType.CLICKS_DOWNLOAD,
            },
          ]
        : []),
    ],
    [currentOrderId]
  );

  // modal handler
  const onOpenAddProductModal = () => {
    setModalType(AddProductToOrderModalType.ADD_PRODUCT);
    showAddProductModal();
  };
  const onOpenRemapProductModal = (orderLine: ComOrderDataLine) => {
    setSelectedLine(orderLine);
    setModalType(AddProductToOrderModalType.REMAP_PRODUCT);
    showAddProductModal();
  };
  const onOpenDiscountModal = (
    line: ComOrderDataLine | undefined,
    discountType = OrderDiscountLevel.ITEM
  ) => {
    if (line) {
      setSelectedLine(line);
    }
    setOrderDiscountType(discountType);
    showDiscountModal();
  };
  const onOpenOrderLineDetailModal = (line: ComOrderDataLine) => {
    setSelectedLine(line);
    showOrderLineDetailModal();
  };
  // actions
  const getOrder = React.useCallback(() => {
    if (!isPOFile) {
      fetchOrder({
        workspaceId: sellerWorkspaceId,
        orderId: Number(orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: customerId,
        },
      });
    } else {
      fetchPoFile({
        workspaceId: sellerWorkspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: orderId,
          sortBy: 'sequence',
          sortDirection: 'ASC',
        },
      });
    }
  }, [customerId, isPOFile, orderId, sellerWorkspaceId]);
  const onSaveChanges = (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => {
    const updateOrder = ['quantity', 'remap'].includes(type)
      ? replaceOrderLine
      : editOrder;
    updateOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          isPriceUpdated
            ? {
                quantity: updatedLine?.newQty,
                productVariantId: updatedLine?.productVariantId,
                unitPrice: updatedLine?.newPrice,
              }
            : {
                quantity: updatedLine?.newQty,
                productVariantId: updatedLine?.productVariantId,
                discount: updatedLine?.discount,
                discountType: updatedLine?.discountType,
              },
        ],
        orderId: updatedLine?.orderId?.toString(),
      },
    });
  };
  const onAddNewProduct = (selectedProduct: ProductVariants) => {
    const body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: selectedProduct?.minOrderQty,
          productVariantId: selectedProduct?.productVariantId,
          unitPrice: selectedProduct?.price,
        },
      ],
      orderId: currentOrderId,
    };
    replaceOrderLine({
      workspaceId: sellerWorkspaceId,
      body: body,
    });
  };
  const onRemapProduct = (selectedProduct: ProductVariants) => {
    replaceOrderLine2({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            productVariantId: selectedProduct?.id,
            poFileLineId: selectedLine?.poFileLineId,
            quantity: selectedProduct?.minOrderQty,
            orderLineId: selectedLine?.orderLineId,
          },
        ],
        orderId: currentOrderId,
      },
    }).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Error! Please try again',
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        //success

        const formattedEditResponse = extractDataFromOrder(
          editOrderResponse?.data?.order,
          editOrderResponse?.data?.orderLines
        );
        const replacedLine = formattedEditResponse?.lines?.[0];
        // update lines
        const foundIndex = editLines.findIndex(
          (line) => line.poFileLineId === replacedLine?.poFileLineId
        );

        const newLines = [...editLines];
        if (foundIndex !== -1) {
          newLines[foundIndex] = replacedLine;
          setEditLines(newLines);
        }
        // update summary
        setOrderDetailsSummary({
          ...orderDetailsSummary,
          total: Number(editOrderResponse?.data?.order?.total || '0'),
          totalWithTax: Number(
            editOrderResponse?.data?.order?.totalWithTax || '0'
          ),
          tax: editOrderResponse?.data?.order?.taxAmount,
          discount: editOrderResponse?.data?.order?.discount,
          skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
        });

        //show notification
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: 'Product Remapped Successfully!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }

      setSelectedLine(undefined);
    });
  };
  const onApplyDiscount = (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => {
    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: line?.newQty,
          productVariantId: line?.productVariantId,
        } as UpdatedLine,
      ],
      orderId: line?.orderId?.toString(),
    };

    if (orderDiscountType === OrderDiscountLevel.ITEM) {
      body.lines[0] = {
        ...body.lines[0],
        discount: discount,
        discountType: discountType,
      };
    }

    if (orderDiscountType === OrderDiscountLevel.ORDER) {
      body = {
        ...body,
        discount: discount,
        discountType: discountType,
      };
    }
    editOrder({
      workspaceId: sellerWorkspaceId,
      body,
    }).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Error! Please try again',
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: `${orderDiscountType} level discount applied successfully!`,
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    });
  };
  const onDelete = (item: ComOrderDataLine) => {
    replaceOrderLine2({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: 0,
            productVariantId: item?.productVariantId,
            poFileLineId: item?.poFileLineId,
          },
        ],
        orderId: item?.orderId?.toString(),
        poFileId: data?.poFileId,
      },
    }).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: 'Error! Please try again',
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        //success

        // update lines
        const filteredEditLines = editLines.filter((line) =>
          isUndefined(item?.productVariantId) || isNull(item?.productVariantId)
            ? line?.poFileLineId !== item?.poFileLineId
            : line?.productVariantId !== item?.productVariantId
        );
        setEditLines(filteredEditLines);

        // update summary
        setOrderDetailsSummary({
          ...orderDetailsSummary,
          total: Number(editOrderResponse?.data?.order?.total || '0'),
          totalWithTax: Number(
            editOrderResponse?.data?.order?.totalWithTax || '0'
          ),
          tax: editOrderResponse?.data?.order?.taxAmount,
          discount: editOrderResponse?.data?.order?.discount,
          skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
        });

        //show notification
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: 'Product deleted successfully!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    });
  };
  const onSubmitOrder = () => {
    checkout({
      sellerWorkspaceId,
      customerId,
      poFileIds: [data?.poFileId],
    });
  };
  const onAcceptOrder = () => {
    if (isPOFile) {
      approvePo({
        sellerWorkspaceId,
        customerId: customerId,
        poFileId: orderId,
        status: OrderStatusEnum.APPROVED,
      });
    } else {
      approveOrder({
        workspaceId: sellerWorkspaceId,
        body: [
          {
            orderId: Number(orderId),
            status: OrderStatusEnum.APPROVED,
          },
        ],
      });
    }
  };
  const handleReorderClick = () => {
    dispatch(updateReOrderProductList(data.lines));
    dispatch(updateReorderCustomerId(data.customerId));
    handleReorderModalPress();
  };
  const onGoBack = () => {
    isCreateOrderFlow
      ? // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.THREAD_SCREEN,
        })
      : navigation.canGoBack() && navigation.goBack();
    dispatch(closeChatActionDrawer());
  };
  const onMenuOptionClick = () => {
    setMoreOptionsOpen(!moreOptionsOpen);
  };
  // side effects

  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onGoBack();
        return true;
      }
    );
    return () => backHandler.remove();
  }, []);

  React.useEffect(() => {
    if (data?.lines?.length) {
      setEditLines(data.lines);
      setOrderDetailsSummary(data);
    }
  }, [data]);

  React.useEffect(() => {
    getOrder();
  }, []);

  React.useEffect(() => {
    if (editOrderResponse.isSuccess && !editOrderResponse.data?.errors.length) {
      setOrderDetailsSummary({
        ...orderDetailsSummary,
        total: Number(editOrderResponse?.data?.order?.total || '0'),
        totalWithTax: Number(
          editOrderResponse?.data?.order?.totalWithTax || '0'
        ),
        tax: editOrderResponse?.data?.order?.taxAmount,
        discount: editOrderResponse?.data?.order?.discount,
        skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
      });

      const formattedEditResponse = extractDataFromOrder(
        editOrderResponse?.data?.order
      );

      const updatedLine = formattedEditResponse?.lines?.[0];

      const foundUpdatedLineIndex = editLines.findIndex(
        (line) => line.productVariantId === updatedLine?.productVariantId
      );
      if (updatedLine && editOrderResponse?.data?.order?.lines?.length >= 1) {
        if (foundUpdatedLineIndex > -1) {
          // case update: existing line

          const updatedEditLines = [...editLines];
          updatedEditLines[foundUpdatedLineIndex] = {
            ...updatedLine,
            moq: updatedEditLines[foundUpdatedLineIndex].moq,
          };
          setEditLines(updatedEditLines);
        } else {
          //case add: new line
          setEditLines((prev) => [...prev, updatedLine]);
        }
      }
    }

    if (
      editOrderResponse.isError ||
      (editOrderResponse.isSuccess && editOrderResponse.data?.errors.length)
    ) {
      const defaultErrorMessage = 'Something went wrong!';
      const errorMessage = editOrderResponse.isError
        ? // @ts-ignore
          typeof editOrderResponse.error?.data?.message?.message === 'string'
          ? // @ts-ignore
            editOrderResponse.error?.data?.message?.message
          : defaultErrorMessage
        : editOrderResponse.data.message || defaultErrorMessage;
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: errorMessage,
          canDisplay: true,
          responseStatus: '',
        })
      );
    }
  }, [editOrderResponse]);

  React.useEffect(() => {
    if (
      replaceOrderLineResponse.isSuccess &&
      !replaceOrderLineResponse.data?.errors.length
    ) {
      setOrderDetailsSummary({
        ...orderDetailsSummary,
        total: Number(replaceOrderLineResponse?.data?.order?.total || '0'),
        totalWithTax: Number(
          replaceOrderLineResponse?.data?.order?.totalWithTax || '0'
        ),
        tax: replaceOrderLineResponse?.data?.order?.taxAmount,
        discount: replaceOrderLineResponse?.data?.order?.discount,
        skuCount:
          replaceOrderLineResponse?.data?.order?.skucount?.toString() || '0',
      });

      const formattedEditResponse = extractDataFromOrder(
        replaceOrderLineResponse?.data?.order
      );

      const updatedLine = formattedEditResponse?.lines?.[0];

      const foundUpdatedLineIndex = editLines.findIndex(
        (line) => line.productVariantId === updatedLine?.productVariantId
      );
      if (
        updatedLine &&
        replaceOrderLineResponse?.data?.order?.lines?.length >= 1
      ) {
        if (foundUpdatedLineIndex > -1) {
          // case update: existing line

          const updatedEditLines = [...editLines];
          updatedEditLines[foundUpdatedLineIndex] = {
            ...updatedLine,
            moq: updatedEditLines[foundUpdatedLineIndex].moq,
          };
          setEditLines(updatedEditLines);
        } else {
          //case add: new line
          setEditLines((prev) => [...prev, updatedLine]);
        }
      }
    }

    if (
      replaceOrderLineResponse.isError ||
      (replaceOrderLineResponse.isSuccess &&
        replaceOrderLineResponse.data?.errors.length)
    ) {
      const defaultErrorMessage = 'Something went wrong!';
      const errorMessage = replaceOrderLineResponse.isError
        ? // @ts-ignore
          typeof replaceOrderLineResponse.error?.data?.message?.message ===
          'string'
          ? // @ts-ignore
            replaceOrderLineResponse.error?.data?.message?.message
          : defaultErrorMessage
        : replaceOrderLineResponse.data.message || defaultErrorMessage;
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: errorMessage,
          canDisplay: true,
          responseStatus: '',
        })
      );
    }
  }, [replaceOrderLineResponse]);

  React.useEffect(() => {
    if (
      approveOrderResponse.isSuccess ||
      approvePoResponse.isSuccess ||
      checkoutResponse.isSuccess
    ) {
      dispatch(
        updateSuccesOrderModal({
          isOpen: true,
          isOnlyNavigateToThreads: isCreateOrderFlow,
          type: isSubmitOrder
            ? SuccessOrderModalType.SUBMITTED
            : SuccessOrderModalType.APPROVED,
          data: isSubmitOrder
            ? {
                orderNo: checkoutResponse.data?.orders?.[0].refOrderNumber,
                skuCount: checkoutResponse.data?.orders?.[0].orderLine.length,
              }
            : isPOFile
            ? {
                skuCount: approvePoResponse.data?.[0]?.lines?.length,
                orderNo:
                  approvePoResponse.data?.[0]?.orderMetaData?.refOrderNumber,
              }
            : {
                skuCount: approveOrderResponse.data?.[0]?.lines?.length,
                orderNo:
                  approveOrderResponse.data?.[0]?.orderMetaData?.refOrderNumber,
              },
        })
      );
    } else if (
      approveOrderResponse.isError ||
      approvePoResponse.isError ||
      checkoutResponse.isError
    ) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: `Order Failed to ${
            isSubmitOrder ? 'Submitted' : 'Approved'
          } please try again`,
          canDisplay: true,
          responseStatus: '',
        })
      );
    }
  }, [isPOFile, checkoutResponse, approvePoResponse, approveOrderResponse]);

  const renderHeader = () => (
    <View>
      {isLoading ? (
        <ListShimmerLoader paddingTop={16} listItemCount={1} />
      ) : (
        <>
          <OrderDetailSummaryCard
            data={orderDetailsSummary}
            onPressTags={showOrderTagModal}
            isShowSummary={!isRenderFooter}
          />
          {Boolean(editLines?.length) && (
            <Text
              style={[
                globalStyles.pL16,
                globalStyles.pT10,
                globalStyles.pB4,
                globalStyles.ttHovesDemiBold10,
                globalStyles.lineHeight18,
                globalStyles.letterSpaceOneAndtwoTenth,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {`${getFormattedNumber(editLines?.length || 0)} ${
                editLines?.length === 1
                  ? Strings.PRODUCT_ORDERED
                  : Strings.PRODUCTS_ORDERED
              }`}
            </Text>
          )}
        </>
      )}
    </View>
  );
  const renderFooter = () => {
    return (
      <OrderDetailsFooter
        netOrderValue={orderDetailsSummary?.totalWithTax || '0'}
        onOpenDiscountModal={onOpenDiscountModal}
        isSubmitOrder={isSubmitOrder}
        isAcceptOrder={isAcceptOrder}
        isCancelOrder={isCancelOrder}
        onAcceptOrder={onAcceptOrder}
        onSubmitOrder={onSubmitOrder}
        onShowOrderSummary={showOrderSummaryModal}
        onShowCancelOrder={showCancelOrderModal}
        isSuccessButtonLoading={isSuccessButtonLoading}
      />
    );
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.ORDER_DETAILS}
        subHeaderText={subHeaderText}
        showActions={poFileResponse.isSuccess || orderResponse.isSuccess}
        onGoBack={onGoBack}
        onAddIconClick={allowEdit && onOpenAddProductModal}
        onReorderClick={
          !isUndefined(orderDetailsSummary?.status) &&
          getOrderStatus(orderDetailsSummary?.status) !== Strings.DRAFT &&
          !isDaybook &&
          handleReorderClick
        }
        onMenuOptionClick={onMenuOptionClick}
      />
      <FlashList
        data={isLoading ? [] : editLines}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{
          paddingTop: 16,
        }}
        renderItem={({ item }) => {
          return (
            <ProductEditCard
              data={item}
              onSave={onSaveChanges}
              onDelete={onDelete}
              isEditable={allowEdit}
              isRemapable={
                allowEdit && data?.importSource !== OrderImportSourceEnum.MANUAL
              }
              onRemap={onOpenRemapProductModal}
              onOpenDiscountModal={onOpenDiscountModal}
              onOpenOrderLineDetailModal={onOpenOrderLineDetailModal}
            />
          );
        }}
        estimatedItemSize={40}
        keyboardShouldPersistTaps={'never'}
        ListEmptyComponent={
          isLoading ? (
            <ActivityIndicator size={'large'} style={globalStyles.mT16} />
          ) : null
        }
      />
      {isRenderFooter && renderFooter()}
      <OrderDetailsEditModalGroup
        ref={orderDetailsEditModalGroupRef}
        status={data?.status}
        modalType={modalType}
        orderLines={editLines}
        onAddNewProduct={onAddNewProduct}
        onDelete={onDelete}
        onSave={onSaveChanges}
        onRemapProduct={onRemapProduct}
        onApplyDiscount={onApplyDiscount}
        orderDiscountType={orderDiscountType}
        selectedLine={selectedLine}
        orderSummary={orderDetailsSummary}
        orderId={currentOrderId}
        getOrder={getOrder}
      />
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
    </View>
  );
};
