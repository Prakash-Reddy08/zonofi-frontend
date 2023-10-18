import {
  POLineData,
  PoFile,
  getActivePoOrderSummary,
  getSelectedPos,
  getSelectedPrincipalAccount,
  store,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { CartScreenModalGroupRefObject } from '../types';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ZONOAPPROUTES } from '../constants';
import {
  CheckoutModal,
  CongratulationsCartModal,
  OrderDetailsCheckoutModal,
} from '../cart-stack';
import { SearchBottomSheetModal } from './search-modal';

interface CartScreenModalGroupProps {
  navigation: any;
  cartData: PoFile[];
}

export const CartScreenModalGroup = forwardRef(
  (
    props: CartScreenModalGroupProps,
    ref: Ref<CartScreenModalGroupRefObject>
  ) => {
    const { navigation, cartData } = props;
    const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
    const cartSummary = getActivePoOrderSummary(store.getState());
    const [modalVisibility, setModalVisiblity] = React.useState({
      visible: false,
      deleteModal: false,
    });

    const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
    const [deleteManualOrder, manualOrderDeleteResponse] =
      useDeleteFromActiveOrderMutation();
    const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
    const orderDetailsCheckouModalRef = React.useRef<BottomSheet>(null);
    const searchModalRef = React.useRef<BottomSheetModal>(null);

    const hideOrderDetailsCheckOutModal = () => {
      orderDetailsCheckouModalRef.current.close();
    };
    const showCongratulationsCartModal = () => {
      congratulationsCartModalRef?.current?.present();
    };
    const hideCongratulationsCartModal = () => {
      congratulationsCartModalRef?.current?.dismiss();
    };

    const showOrderDetailsCheckOutModal = () => {
      orderDetailsCheckouModalRef?.current?.expand();
    };

    const showSearchModal = () => {
      searchModalRef?.current?.present();
    };

    const navigateToOrders = () => {
      navigation.navigate(ZONOAPPROUTES.ORDERS_SCREEN);
      hideCongratulationsCartModal();
    };

    React.useImperativeHandle(ref, () => ({
      onDeletePress,
      showOrderDetailsCheckOutModal,
      showSearchModal,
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

    const onDeletePress = (data: POLineData[]) => {
      setDeleteLines(data);
      setModalVisiblity({ visible: true, deleteModal: true });
    };

    const onCheckout = () => {
      const selectedPos = getSelectedPos(store.getState());
      if (selectedPrincipal) {
        checkout({
          sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          customerId: selectedPrincipal?.inviteId,
          poFileIds: selectedPos,
        });
      }
    };

    React.useEffect(() => {
      if (checkoutResponse?.isSuccess && checkoutResponse.data) {
        setModalVisiblity((prev) => {
          return { ...prev, visible: false };
        });
        hideOrderDetailsCheckOutModal();
        showCongratulationsCartModal();
      }
    }, [checkoutResponse]);

    React.useEffect(() => {
      if (
        manualOrderDeleteResponse?.isSuccess &&
        manualOrderDeleteResponse?.data
      ) {
        setModalVisiblity((prev) => {
          return { ...prev, visible: false };
        });
        setDeleteLines([]);
      }
    }, [manualOrderDeleteResponse]);

    return (
      <React.Fragment>
        <CheckoutModal
          cartData={cartData}
          isVisible={modalVisibility?.visible}
          variant={modalVisibility?.deleteModal ? 'delete' : 'success'}
          cancelButtonOnPress={() => {
            setModalVisiblity((prev) => {
              return { ...prev, visible: false };
            });
          }}
          primaryButtonOnPress={() => {
            if (modalVisibility?.deleteModal) onManualDelete();
            else onCheckout();
          }}
          isLoading={
            modalVisibility?.deleteModal
              ? manualOrderDeleteResponse?.isLoading
              : checkoutResponse?.isLoading
          }
          deleteLinesCount={deleteLines?.length}
        />
        <CongratulationsCartModal
          ordersCount={checkoutResponse?.data?.orders?.length}
          ref={congratulationsCartModalRef}
          navigateToOrders={navigateToOrders}
        />
        <OrderDetailsCheckoutModal
          ref={orderDetailsCheckouModalRef}
          onPress={() => {
            setModalVisiblity({ visible: true, deleteModal: false });
          }}
          orderSummary={cartSummary}
          cartData={cartData}
        />
        <SearchBottomSheetModal ref={searchModalRef} />
      </React.Fragment>
    );
  }
);
