import {
  POLineData,
  dispatch,
  getSelectedPos,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getWorkspaceId,
  showToast,
  updateSelectedPos,
  updateSelectedOrder,
  useAppSelector,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
  useDeletePoFileMutation,
  useLazyGetEventsQuery,
  ComOrderDataLine,
  POLines,
  extractOrderLineFromPO,
  getIsfromSellerAction,
  CheckoutOrder,
  useUpdateDiscountAndPriceOrderMutation,
  useLazyGetCartQuery,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import {
  CartScreenModalGroupRefObject,
  DiscountType,
  ErrorVariants,
  OrderDiscountLevel,
} from '../types';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ZONOAPPROUTES } from '../constants';
import {
  CheckoutModal,
  CongratulationsCartModal,
  OrderDetailsCheckoutModal,
} from '../cart-stack';
import { SearchBottomSheetModal } from './search-modal';
import _ from 'lodash';
import moment from 'moment';
import { AddOrderDiscountModal, OrderLineDetailModal } from '../order-stack';
import { mapPoLineDataToComOrderDataLine } from '../helpers';

interface CartScreenModalGroupProps {
  navigation: any;
  enableOrderDetailsCheckOutModal?: boolean;
  isFromCampaign?: boolean;
  checkoutSkuCount?: number;
}

export const CartScreenModalGroup = forwardRef(
  (
    props: CartScreenModalGroupProps,
    ref: Ref<CartScreenModalGroupRefObject>
  ) => {
    const {
      navigation,
      isFromCampaign,
      enableOrderDetailsCheckOutModal = true,
      checkoutSkuCount = 0,
    } = props;

    // Local state
    const [isDeleteModal, setIsDeleteModal] = React.useState<boolean>(false);
    const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
    const [deletePoId, setDeletePoId] = React.useState<string>('');
    const [selectedLine, setselectedLine] = React.useState<ComOrderDataLine>();

    // Modal references
    const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
    const orderDetailsCheckoutModalRef = React.useRef<BottomSheet>(null);
    const checkoutModalRef = React.useRef<BottomSheetModal>(null);
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const orderLineDetailModalRef = React.useRef<BottomSheetModal>(null);
    const orderDiscountModalRef = React.useRef<BottomSheetModal>(null);
    const [successOrderData, setSuccessOrderData] =
      React.useState<CheckoutOrder | null>(null);
    // API hooks
    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
    const [fetchCart] = useLazyGetCartQuery();
    const [deleteManualOrder, manualOrderDeleteResponse] =
      useDeleteFromActiveOrderMutation();
    const [deletePo, deletePoResponse] = useDeletePoFileMutation();
    const [updatePriceOrDiscount, updatePriceOrDiscountRes] =
      useUpdateDiscountAndPriceOrderMutation();
    const [fetchEvents] = useLazyGetEventsQuery();

    // Redux selectors
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPos = useAppSelector(getSelectedPos);
    const fromSellerAction = useAppSelector(getIsfromSellerAction);

    // Current tab index
    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
    const showCheckOutModal = () => {
      checkoutModalRef?.current?.present();
      setIsDeleteModal(false);
    };

    const hideCheckOutModal = () => {
      checkoutModalRef?.current?.dismiss();
    };

    const hideOrderDetailsCheckOutModal = () => {
      orderDetailsCheckoutModalRef?.current?.close();
    };
    const showCongratulationsCartModal = () => {
      congratulationsCartModalRef?.current?.present();
    };
    const hideCongratulationsCartModal = () => {
      congratulationsCartModalRef?.current?.dismiss();
    };

    const showOrderDetailsCheckOutModal = () => {
      orderDetailsCheckoutModalRef?.current?.expand();
    };

    const showSearchModal = () => {
      searchModalRef?.current?.present();
    };

    const showOrderLineDetailModal = (data: POLines) => {
      if (currentTabIndex === 0) {
        const discount =
          Number(data?.linePrice || 0) - Number(data?.discountedLinePrice || 0);
        const temp: ComOrderDataLine = {
          sequence: '',
          skuCode: data.product?.sku,
          title: data.product?.name,
          moq: data.product?.MOQ,
          quantity: data.quantity,
          price: Number(data?.unitPriceWithTax || data?.unitPrice),
          newPrice: Number(data?.unitPriceWithTax || data?.unitPrice),
          total: Number(data?.linePriceWithTax),
          newQty: data.quantity,
          productVariantId: data.productVariantId,
          deleted: false,
          isEdited: false,
          promotionNames: [],
          discountedPrice: Number(data?.discountedUnitPriceWithTax),
          discountedTotal: Number(data?.discountedLinePriceWithTax),
          promotionIds: [data.promotionId?.toString()],
          discount,
          lineTax: (
            Number(data?.linePriceWithTax) - Number(data?.linePrice)
          ).toString(),
          ...(discount > 0
            ? {
                lineDiscount: {
                  discount: discount * 100,
                  discountType: DiscountType.DIRECT,
                },
              }
            : {}),
        };
        setselectedLine(temp);
      } else {
        const selectedLine = extractOrderLineFromPO(data);
        setselectedLine(selectedLine);
      }
      orderLineDetailModalRef?.current?.present();
    };

    const navigateToOrders = () => {
      hideCongratulationsCartModal();
      if (fromSellerAction) {
        navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
          screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
        });
      } else if (isFromCampaign) {
        navigation.navigate(ZONOAPPROUTES.CART_STACK, {
          screen: ZONOAPPROUTES.CART_SUCCESS_SCREEN,
          params: {
            data: { order: successOrderData, skuCount: checkoutSkuCount },
          },
        });
      } else {
        navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
          screen: ZONOAPPROUTES.ORDERS_SCREEN,
        });
      }
    };

    const showAddDiscountModal = (data: POLineData) => {
      setselectedLine(mapPoLineDataToComOrderDataLine(data));
      orderDiscountModalRef.current?.present();
    };

    React.useImperativeHandle(ref, () => ({
      onDeletePress,
      showOrderDetailsCheckOutModal,
      showSearchModal,
      onDeletePoFile,
      deletePoFileLineIdsInThePoFile,
      showCheckOutModal,
      showOrderLineDetailModal,
      showAddDiscountModal,
    }));

    const onManualDelete = () => {
      deleteManualOrder({
        sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        customerId: selectedPrincipal?.inviteId,
        lines: deleteLines?.map((x) => ({
          orderId: x?.orderId,
          orderLineId: x?.orderLineId,
        })),
      });
    };

    const onPoFileDelete = () => {
      if (deleteLines.length > 0) {
        deletePo({
          workspaceId: selectedPrincipal.principalWorkspaceId,
          poFileLineIds: deleteLines?.map((x) => x.poFileLineId || x.id),
          poFileId: deletePoId,
          customerId: selectedPrincipal?.inviteId,
        });
      } else {
        deletePo({
          workspaceId: selectedPrincipal.principalWorkspaceId,
          poFileId: deletePoId,
          customerId: selectedPrincipal.inviteId,
        });
      }
    };

    const onDeletePress = (data: POLineData[]) => {
      setDeleteLines(data);
      showCheckOutModal();
      setIsDeleteModal(true);
    };

    function deletePoFileLineIdsInThePoFile<T>(data: T[], poFileId: string) {
      setDeleteLines(data);
      setDeletePoId(poFileId);
      showCheckOutModal();
      setIsDeleteModal(true);
    }

    const onDeletePoFile = (id: string) => {
      setDeletePoId(id);
      showCheckOutModal();
      setIsDeleteModal(true);
    };

    const onCheckout = () => {
      if (selectedPrincipal) {
        checkout({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          customerId: selectedPrincipal?.inviteId,
          poFileIds: selectedPos,
        });
      }
    };

    const onApplyDiscount = (
      line: ComOrderDataLine,
      discountType: DiscountType,
      discount: number,
      orderDiscountType: OrderDiscountLevel
    ) => {
      const body = {
        customerId: selectedPrincipal?.inviteId || '',
        lines: [
          {
            quantity: line?.newQty,
            productVariantId: line?.productVariantId,
            discount,
            discountType,
          },
        ],
        orderId: line?.orderId?.toString(),
      };

      updatePriceOrDiscount({
        workspaceId: selectedPrincipal?.principalWorkspaceId || '',
        body,
      });
    };

    React.useEffect(() => {
      if (
        checkoutResponse?.isSuccess &&
        checkoutResponse.data &&
        checkoutResponse.data.orders?.length > 0
      ) {
        hideOrderDetailsCheckOutModal();
        hideCheckOutModal();
        dispatch(updateSelectedOrder([]));
        showCongratulationsCartModal();
        fetchEvents({
          workspaceId: workspaceId,
          params: {
            startDate: moment().format('MM-DD-YYYY'),
            pageNo: 1,
          },
        });
        setSuccessOrderData(checkoutResponse.data?.orders?.[0]);
      } else if (
        checkoutResponse?.isError ||
        checkoutResponse?.data?.orders?.length === 0
      ) {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Failed to checkout order',
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
        hideCheckOutModal();
      }
    }, [checkoutResponse]);

    React.useEffect(() => {
      if (
        manualOrderDeleteResponse?.isSuccess &&
        manualOrderDeleteResponse?.data
      ) {
        hideCheckOutModal();
        setDeleteLines([]);
      } else if (manualOrderDeleteResponse?.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message: `Error deleting manual order`,
            responseStatus: 'WARNING',
            type: ErrorVariants.DANGER,
          })
        );
        hideCheckOutModal();
      }
    }, [manualOrderDeleteResponse]);

    React.useEffect(() => {
      if (deletePoResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message: `Error deleting PO file`,
            responseStatus: 'WARNING',
            type: ErrorVariants.DANGER,
          })
        );
        hideCheckOutModal();
      } else if (deletePoResponse.isSuccess) {
        dispatch(
          showToast({
            canDisplay: true,
            message: deletePoResponse.data.message,
            responseStatus: 'SUCCESS',
            type: ErrorVariants.SUCCESS,
          })
        );
        hideCheckOutModal();
        if (
          _.isNil(deletePoResponse.originalArgs.poFileLineIds) ||
          _.isEmpty(deletePoResponse.originalArgs.poFileLineIds)
        ) {
          updateSelectedPos([]);
          navigation.navigate(ZONOAPPROUTES.CART_STACK, {
            screen: ZONOAPPROUTES.CART_SCREEN,
          });
        }
      }
      setDeletePoId('');
    }, [deletePoResponse]);

    React.useEffect(() => {
      if (updatePriceOrDiscountRes.isSuccess) {
        fetchCart({
          workspaceId: selectedPrincipal?.principalWorkspaceId || '',
          params: {
            sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || '',
            customerId: selectedPrincipal?.inviteId || '',
            includeActiveOrders: true,
            includeSummary: true,
          },
        });
      }
    }, [updatePriceOrDiscountRes]);

    React.useEffect(() => {
      if (currentTabIndex !== 0) {
        hideOrderDetailsCheckOutModal();
      } else {
        showOrderDetailsCheckOutModal();
      }
    }, [currentTabIndex]);

    return (
      <React.Fragment>
        <CheckoutModal
          ref={checkoutModalRef}
          variant={isDeleteModal ? 'delete' : 'success'}
          cancelButtonOnPress={hideCheckOutModal}
          primaryButtonOnPress={() => {
            if (isDeleteModal) {
              if (currentTabIndex === 0) onManualDelete();
              else onPoFileDelete();
            } else onCheckout();
          }}
          isLoading={
            isDeleteModal
              ? manualOrderDeleteResponse?.isLoading ||
                deletePoResponse?.isLoading
              : checkoutResponse?.isLoading
          }
          deleteLinesCount={deleteLines?.length}
        />
        <CongratulationsCartModal
          ordersCount={checkoutResponse?.data?.orders?.length}
          ref={congratulationsCartModalRef}
          navigateToOrders={navigateToOrders}
          isFromCampaign={isFromCampaign}
        />

        {enableOrderDetailsCheckOutModal && (
          <OrderDetailsCheckoutModal
            ref={orderDetailsCheckoutModalRef}
            onPress={() => {
              showCheckOutModal();
              setIsDeleteModal(false);
            }}
          />
        )}

        <SearchBottomSheetModal ref={searchModalRef} />
        <OrderLineDetailModal
          ref={orderLineDetailModalRef}
          orderLine={selectedLine}
        />
        <AddOrderDiscountModal
          ref={orderDiscountModalRef}
          onApply={onApplyDiscount}
          orderDiscountType={OrderDiscountLevel.ITEM}
          data={selectedLine!}
        />
      </React.Fragment>
    );
  }
);
