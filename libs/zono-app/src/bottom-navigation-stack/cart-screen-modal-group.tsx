import {
  POLineData,
  dispatch,
  getSelectedPos,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getWorkspaceId,
  showToast,
  store,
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
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef, useState } from 'react';
import { CartScreenModalGroupRefObject, ErrorVariants } from '../types';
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
import { OrderLineDetailModal } from '../chat-stack';

interface CartScreenModalGroupProps {
  navigation: any;
  enableOrderDetailsCheckOutModal?: boolean;
}

export const CartScreenModalGroup = forwardRef(
  (
    props: CartScreenModalGroupProps,
    ref: Ref<CartScreenModalGroupRefObject>
  ) => {
    const { navigation, enableOrderDetailsCheckOutModal = true } = props;
    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const [isDeleteModal, setIsDeleteModal] = React.useState(false);
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);

    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];

    const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
    const [deletePoId, setDeletePoId] = React.useState<string>('');
    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
    const [deleteManualOrder, manualOrderDeleteResponse] =
      useDeleteFromActiveOrderMutation();
    const [deletePo, deletePoResponse] = useDeletePoFileMutation();
    const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
    const orderDetailsCheckoutModalRef = React.useRef<BottomSheet>(null);
    const checkoutModalRef = React.useRef<BottomSheetModal>(null);
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const orderLineDetailModalRef = React.useRef<BottomSheetModal>(null);
    const [fetchEvents] = useLazyGetEventsQuery();
    const workspaceId = useAppSelector(getWorkspaceId);
    const [selectedLine, setselectedLine] = useState<ComOrderDataLine>();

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

    // {
    //   "id": 857760,
    //   "divisionName": "Row crops",
    //   "proratedLinePrice": 220,
    //   "proratedLinePriceWithTax": 246.4,
    //   "status": "MAPPED",
    //   "orderLineId": 857760,
    //   "productVariantId": 36872,
    //   "linePrice": 220,
    //   "linePriceWithTax": 246.4,
    //   "discountedLinePrice": 220,
    //   "discountedLinePriceWithTax": 246.4,
    //   "unitPrice": 220,
    //   "discountedUnitPrice": 220,
    //   "CFA": "Indiranagar",
    //   "quantity": 1,
    //   "orderId": 29465,
    //   "freeQuantity": 0,
    //   "product": {
    //     "sku": "406202402",
    //     "productVariantId": 36872,
    //     "MOQ": 1,
    //     "description": "Paddy",
    //     "name": "",
    //     "packSize": 1
    //   },
    //   "promotionId": 0,
    //   "CFAId": "5af2d2f7-d210-4f05-bfb3-ab6a9d7a80ba",
    //   "divisionId": "d125482f-82ff-4f50-accf-3187bc72783a",
    //   "modeOfOrder": "manual",
    //   "taxCategory": "GST-12"
    // }

    const showOrderLineDetailModal = (data: POLines) => {
      if (currentTabIndex === 0) {
        const temp: ComOrderDataLine = {
          sequence: '',
          skuCode: data.product?.sku,
          title: data.product?.name,
          moq: data.product?.MOQ,
          quantity: data.quantity,
          price: Number(data.unitPrice),
          newPrice: Number(data.unitPrice),
          total: Number(data.linePrice),
          newQty: data.quantity,
          productVariantId: data.productVariantId,
          deleted: false,
          isEdited: false,
          promotionNames: [],
          discountedPrice: Number(data?.discountedUnitPrice),
          discountedTotal: Number(data?.discountedLinePrice),
          promotionIds: [data.promotionId.toString()],
          lineTax: (
            Number(data?.linePriceWithTax) - Number(data?.linePrice)
          ).toString(),
        };
        setselectedLine(temp);
      } else {
        const selectedLine = extractOrderLineFromPO(data);
        setselectedLine(selectedLine);
      }
      orderLineDetailModalRef?.current?.present();
    };

    const navigateToOrders = () => {
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.ORDERS_SCREEN,
      });
      hideCongratulationsCartModal();
    };

    React.useImperativeHandle(ref, () => ({
      onDeletePress,
      showOrderDetailsCheckOutModal,
      showSearchModal,
      onDeletePoFile,
      deletePoFileLineIdsInThePoFile,
      showCheckOutModal,
      showOrderLineDetailModal,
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
          poFileLineIds: deleteLines?.map((x) => x.poFileLineId),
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

    const selectedPos = useAppSelector(getSelectedPos);
    const onCheckout = () => {
      if (selectedPrincipal) {
        checkout({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          customerId: selectedPrincipal?.inviteId,
          poFileIds: selectedPos,
        });
      }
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
      </React.Fragment>
    );
  }
);
