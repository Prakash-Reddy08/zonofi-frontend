import {
  POLineData,
  PoFile,
  dispatch,
  getActivePoOrderSummary,
  getSelectedPos,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  showToast,
  store,
  useAppSelector,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
  useDeletePoFileMutation,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { CartScreenModalGroupRefObject, ErrorVariants } from '../types';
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
    const currentTab = useAppSelector(getTabsCurrentIndex);

    const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
    const [deletePoId, setDeletePoId] = React.useState<string>('');
    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
    const [deleteManualOrder, manualOrderDeleteResponse] =
      useDeleteFromActiveOrderMutation();
    const [deletePo, deletePoResponse] = useDeletePoFileMutation();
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
      onDeletePoFile,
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
      deletePo({
        workspaceId: selectedPrincipal.principalWorkspaceId,
        poFileId: deletePoId,
        customerId: selectedPrincipal.inviteId,
      });
    };

    const onDeletePress = (data: POLineData[]) => {
      setDeleteLines(data);
      setModalVisiblity({ visible: true, deleteModal: true });
    };

    const onDeletePoFile = (id: string) => {
      setDeletePoId(id);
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
      } else if (checkoutResponse?.isError) {
        setModalVisiblity((prev) => {
          return { ...prev, visible: false };
        });
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Failed to checkout order',
            responseStatus: '',
            type: ErrorVariants.DANGER,
          })
        );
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
      } else if (deletePoResponse.isSuccess) {
        dispatch(
          showToast({
            canDisplay: true,
            message: deletePoResponse.data.message,
            responseStatus: 'SUCCESS',
            type: ErrorVariants.SUCCESS,
          })
        );
      }
      setModalVisiblity((prev) => {
        return { ...prev, visible: false };
      });
      setDeletePoId('');
    }, [deletePoResponse]);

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
            if (modalVisibility?.deleteModal) {
              if (currentTab === 0) onManualDelete();
              else onPoFileDelete();
            } else onCheckout();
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
