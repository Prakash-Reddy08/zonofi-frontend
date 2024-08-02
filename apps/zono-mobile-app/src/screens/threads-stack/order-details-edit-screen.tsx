import { FlashList } from '@shopify/flash-list/src';
import { getFormattedAmount } from '@zonofi/common';
import {
  ComOrderData,
  ComOrderDataLine,
  ErrorVariants,
  OrderImportSourceEnum,
  OrderStatusEnum,
  ProductVariants,
  UpdatedLine,
  dispatch,
  extractDataFromOrder,
  extractDataFromPO,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  updateReOrderProductList,
  updateReorderCustomerId,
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
  AcceptOrder,
  AddProductToOrderModalType,
  DiscountType,
  InviteUserType,
  ListShimmerLoader,
  MoreOptionTootlip,
  OrderDetailSummaryCard,
  OrderDetailsEditModalGroup,
  OrderDetailsEditModalGroupRefObject,
  OrderDiscountLevel,
  OrderEditActionType,
  ProductEditCard,
  SVGS,
  Strings,
  TopHeader,
  colors,
  getFormattedNumber,
  getOrderStatus,
  globalStyles,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import React, { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { OrderStackNavProps } from '../../navigation';
import { camelCase, isUndefined, startCase } from 'lodash';

export const OrderDetailsEditScreen: React.FC<
  OrderStackNavProps<'OrderDetailsScreen'>
> = ({ navigation, route }) => {
  // apis
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [replaceOrderLine, replaceOrderLineResponse] =
    useUpdateQtyOrRemapOrderMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();

  // ref
  const orderDetailsEditModalGroupRef =
    React.useRef<OrderDetailsEditModalGroupRefObject>();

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

  const showSearchModal = () => {
    orderDetailsEditModalGroupRef?.current?.showSearchModal();
  };
  const showAddProductModal = React.useCallback(() => {
    orderDetailsEditModalGroupRef?.current?.showAddProductModal();
  }, []);
  const showDiscountModal = () => {
    orderDetailsEditModalGroupRef?.current?.showDiscountModal();
  };
  const showOrderLineDetailModal = () => {
    orderDetailsEditModalGroupRef?.current?.showOrderLineDetailModal();
  };

  // local, redux state
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const customerId = selectedPrincipal?.inviteId || route.params.customerId;
  const isDaybook = route?.params?.fromDaybook;
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === 'distributor';
  const userData = getUserData(store.getState());
  const includeArray = ['distributor', 'sales'];
  const isRoleOrderOperator =
    userData.workspaceRoles.includes('order_operator');
  const isUserAllowedToEditOrder = useGetIsUserPermitted(['order_write']);
  const isUserAllowedToAcceptOrder = useGetIsUserPermitted([
    'sales_order_accept',
  ]);

  const subHeaderText = startCase(
    camelCase(
      loggedInUser === InviteUserType.DISTRIBUTOR
        ? selectedPrincipal?.spaceName || ''
        : userData.firstName || ''
    )
  );
  const data: ComOrderData = React.useMemo(() => {
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      return extractDataFromOrder(orderResponse.data);
    }

    return extractDataFromPO(poFileResponse.data);
  }, [orderResponse, poFileResponse]);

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
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);
  const [isCheckout, setIsCheckout] = useState(false);

  const allowEdit = React.useMemo(() => {
    if (isDistributor) {
      return [OrderStatusEnum.ADDING_ITEMS].includes(data?.status);
    }

    if ([OrderStatusEnum.ADDING_ITEMS, 'Submitted'].includes(data?.status)) {
      return isUserAllowedToEditOrder;
    }

    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const isLoading = React.useMemo(() => {
    if (route?.params?.importSource === OrderImportSourceEnum.MANUAL) {
      return orderResponse.isLoading || orderResponse.isUninitialized;
    }

    return poFileResponse.isLoading || poFileResponse.isUninitialized;
  }, [orderResponse, poFileResponse]);

  const moreOptionActionItems = [
    {
      text: Strings.ORDER_STATUS,
      onPress: () => {
        setMoreOptionsOpen(false);
        handlePresentModalPress();
      },
      icon: <SVGS.OrderStatus />,
    },
    {
      text: Strings.DOWNLOAD,
      onPress: () => {
        setMoreOptionsOpen(false);
        showInvoiceDownloadModal();
      },
      icon: <SVGS.DownloadArrow />,
    },
  ];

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
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      fetchOrder({
        workspaceId: sellerWorkspaceId,
        orderId: Number(route.params?.orderId),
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
          pofileId: route.params?.poFileId,
          sortBy: 'sequence',
          sortDirection: 'ASC',
        },
      });
    }
  }, [route.params]);

  const onSaveChanges = (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => {
    const updateOrder =
      type === 'quantity' || 'remap' ? replaceOrderLine : editOrder;
    updateOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          isPriceUpdated
            ? {
                quantity: updatedLine?.newQty?.toString(),
                productVariantId: updatedLine?.productVariantId,
                unitPrice: updatedLine?.newPrice,
              }
            : {
                quantity: updatedLine?.newQty?.toString(),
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
    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: selectedProduct?.minOrderQty,
          productVariantId: selectedProduct?.productVariantId,
          unitPrice: selectedProduct?.price,
        },
      ],
      orderId: route.params?.orderId,
    };
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: body,
    });
  };
  const onRemapProduct = (selectedProduct: ProductVariants) => {
    replaceOrderLine({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            productVariantId: selectedProduct?.id,
            poFileLineId: selectedLine?.poFileLineId,
            quantity: selectedProduct?.minOrderQty?.toString(),
            orderLineId: selectedLine?.orderLineId,
          },
        ],
        orderId: route.params?.orderId.toString(),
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
          (line) => line?.productVariantId === replacedLine.productVariantId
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
          quantity: line?.newQty?.toString(),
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
    replaceOrderLine({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: selectedPrincipal.inviteId || route?.params?.customerId,
        lines: [
          {
            quantity: '0',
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
        const filteredEditLines = editLines.filter(
          (line) => line?.productVariantId !== item?.productVariantId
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
  const onAcceptOrder = () => {
    if (includeArray.includes(loggedInUser)) {
      setIsCheckout(true);
      checkout({
        sellerWorkspaceId,
        customerId: customerId,
        poFileIds: [route.params?.poFileId],
      });
    } else {
      if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
        approvePo({
          sellerWorkspaceId,
          customerId: customerId,
          poFileId: route.params?.poFileId,
          status: OrderStatusEnum.APPROVED,
        });
      } else {
        approveOrder({
          workspaceId: sellerWorkspaceId,
          body: [
            {
              orderId: route.params?.orderId,
              status: OrderStatusEnum.APPROVED,
            },
          ],
        });
      }
    }
  };

  // side effects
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
    if (approveOrderResponse.isSuccess || approvePoResponse.isSuccess) {
      dispatch(
        showToast({
          type: ErrorVariants.SUCCESS,
          message: isCheckout
            ? `Order submitted Successsfully`
            : `Order Approved Successsfully`,
          canDisplay: true,
          responseStatus: '',
        })
      );

      setTimeout(() => {
        setIsCheckout(false);
        navigation.goBack();
      }, 500);
    } else if (approveOrderResponse.isError || approvePoResponse.isError) {
      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message: `Order Failed to approved please try again`,
          canDisplay: true,
          responseStatus: '',
        })
      );
    }
  }, [approvePoResponse, approveOrderResponse, checkoutResponse]);

  const renderHeader = () => (
    <View>
      {isLoading ? (
        <ListShimmerLoader paddingTop={16} listItemCount={1} />
      ) : (
        <>
          <OrderDetailSummaryCard data={orderDetailsSummary} />
          {Boolean(editLines?.length) && (
            <Text
              style={[
                globalStyles.pL16,
                globalStyles.pT24,
                globalStyles.pB12,
                globalStyles.ttHovesDemiBold10,
                globalStyles.lineHeight18,
                globalStyles.letterSpaceOneAndtwoTenth,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {`${getFormattedNumber(editLines?.length || 0)} ${
                Strings.PRODUCTS_ORDERED
              }`}
            </Text>
          )}
        </>
      )}
    </View>
  );
  const renderFooter = () => {
    return (
      <AcceptOrder
        netOrderValue={getFormattedAmount(
          orderDetailsSummary?.totalWithTax || 0
        )}
        onOpenDiscountModal={onOpenDiscountModal}
        onAcceptOrder={onAcceptOrder}
        disabled={!isUserAllowedToAcceptOrder || isDistributor}
      />
    );
  };

  const handleReorderClick = () => {
    dispatch(updateReOrderProductList(data.lines));
    dispatch(updateReorderCustomerId(data.customerId));
    handleReorderModalPress();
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
        onGoBack={navigation.canGoBack && navigation.goBack}
        onAddIconClick={allowEdit && onOpenAddProductModal}
        onReorderClick={
          !isUndefined(orderDetailsSummary?.status) &&
          getOrderStatus(orderDetailsSummary?.status) !== Strings.DRAFT &&
          !isDaybook &&
          handleReorderClick
        }
        onMenuOptionClick={() => setMoreOptionsOpen(!moreOptionsOpen)}
        onSearchClick={showSearchModal}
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
              onRemap={onOpenRemapProductModal}
              onOpenDiscountModal={onOpenDiscountModal}
              onOpenOrderLineDetailModal={onOpenOrderLineDetailModal}
            />
          );
        }}
        estimatedItemSize={40}
        keyboardShouldPersistTaps={'never'}
        ListEmptyComponent={
          isLoading && (
            <ActivityIndicator size={'large'} style={globalStyles.mT16} />
          )
        }
      />
      {!isRoleOrderOperator && allowEdit && !isDistributor && renderFooter()}
      <OrderDetailsEditModalGroup
        downloadId={
          route?.params?.importSource === OrderImportSourceEnum.MANUAL
            ? String(route?.params?.orderId)
            : route?.params?.poFileId
        }
        variant={
          route?.params?.importSource === OrderImportSourceEnum.MANUAL
            ? 'order'
            : 'po'
        }
        invoices={[]}
        orderNumber={String(route?.params?.orderId) || route?.params?.poFileId}
        orderFileName={
          String(route?.params?.orderId) || route?.params?.poFileId
        }
        status={data?.status}
        ref={orderDetailsEditModalGroupRef}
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
