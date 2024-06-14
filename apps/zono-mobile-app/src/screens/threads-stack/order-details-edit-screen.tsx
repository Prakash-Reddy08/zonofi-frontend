import { FlashList } from '@shopify/flash-list/src';
import {
  ErrorVariants,
  OrderImportSourceEnum,
  OrderStatusEnum,
  dispatch,
  getSelectedPrincipalAccount,
  showToast,
  useAppSelector,
  useEditOrderMutation,
  useGetLoggedInUserType,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
} from '@zonofi/seller-rtk-store';
import {
  OrderData,
  OrderDataLine,
  OrderDetailSummaryCard,
  ProductCard,
  ProductEditCard,
  Strings,
  Toast,
  TopHeader,
  colors,
  extractDataFromOrder,
  extractDataFromPO,
  globalStyles,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ThreadsStackNavProps } from '../../navigation';

export const OrderDetailsEditScreen: React.FC<
  ThreadsStackNavProps<'OrderDetailsEditScreen'>
> = ({ navigation, route }) => {
  const [fetchOrder, orderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, poFileResponse] = useGetTrackPODetailsMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUser = useGetLoggedInUserType();
  const data: OrderData = React.useMemo(() => {
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      return extractDataFromOrder(orderResponse.data);
    }

    return extractDataFromPO(poFileResponse.data);
  }, [orderResponse, poFileResponse]);

  const [editLines, setEditLines] = React.useState<OrderDataLine[]>(
    data?.lines || []
  );

  const [orderDetailsSummary, setOrderDetailsSummary] =
    React.useState<OrderData>(data);
  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const allowEdit = React.useMemo(() => {
    if (
      ['sales', 'distributor'].includes(loggedInUser) &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isCustomerPermittedToCreateOrder;
    }
    if (
      !['distributor', 'sales'].includes(loggedInUser) &&
      [OrderStatusEnum.ADDING_ITEMS, 'Submitted'].includes(data?.status)
    ) {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const getOrder = React.useCallback(() => {
    if (route.params?.importSource === OrderImportSourceEnum.MANUAL) {
      fetchOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        orderId: Number(route.params?.orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: selectedPrincipal.inviteId,
        },
      });
    } else {
      fetchPoFile({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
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
    updatedLine: OrderDataLine,
    isPriceUpdated?: boolean
  ) => {
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        customerId: selectedPrincipal.inviteId,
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

  const onDelete = (item: OrderDataLine) => {
    editOrder({
      workspaceId: selectedPrincipal?.principalWorkspaceId,
      body: {
        customerId: selectedPrincipal.inviteId,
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
          (line) => line?.poFileLineId !== item.poFileLineId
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
            type: ErrorVariants.DANGER,
            message: 'Product deleted successfully!',
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    });
  };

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
        (line) =>
          line.poFileLineId === updatedLine?.poFileLineId ||
          line.productVariantId === updatedLine?.productVariantId
      );
      if (updatedLine && editOrderResponse?.data?.order?.lines?.length >= 1) {
        if (foundUpdatedLineIndex > -1) {
          // update case
          const updatedEditLines = [...editLines];
          updatedEditLines[foundUpdatedLineIndex] = updatedLine;
          setEditLines(updatedEditLines);
        } else {
          // add new case
          setEditLines((prev) => [...prev, updatedLine]);
        }
      } else {
        // Delete case (if there is not lines from response)
        // setEditLines(
        //   (editLines || [])?.filter(
        //     (line) => line?.productVariantId !== deleteLine?.productVariantId
        //   )
        // );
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

  const isLoading = React.useMemo(() => {
    return false;
    // orderResponse.isLoading || poFileResponse.isLoading,
  }, [orderResponse, poFileResponse]);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.ORDER_DETAILS}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => navigation.canGoBack && navigation.goBack()}
      />
      <KeyboardAwareScrollView>
        {isLoading ? (
          <ActivityIndicator size={'large'} />
        ) : (
          <OrderDetailSummaryCard data={orderDetailsSummary} />
        )}

        <Text
          style={[
            globalStyles.pH12,
            globalStyles.ttHovesDemiBold10,
            globalStyles.lineHeight18,
            globalStyles.letterSpaceOneAndtwoTenth,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {`${data?.lines?.length || 0} ${Strings.PRODUCTS_ORDERED}`}
        </Text>

        <View style={[globalStyles.flex1]}>
          {allowEdit ? (
            <FlashList
              data={isLoading ? [] : editLines}
              renderItem={({ item }) => {
                return (
                  <ProductEditCard
                    data={item}
                    onSave={onSaveChanges}
                    onDelete={onDelete}
                  />
                );
              }}
              ItemSeparatorComponent={() => <View style={globalStyles.mT12} />}
            />
          ) : (
            <FlashList
              data={data?.lines || []}
              renderItem={({ item }) => {
                return <ProductCard data={item} />;
              }}
              ItemSeparatorComponent={() => <View style={globalStyles.mT12} />}
            />
          )}
        </View>
      </KeyboardAwareScrollView>
      <Toast
        position={{
          top: 120,
        }}
      />
    </View>
  );
};
