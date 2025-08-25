import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  CheckoutOrder,
  ComOrderDataLine,
  ErrorVariants,
  POLineData,
  POLines,
  dispatch,
  extractOrderLineFromPO,
  getSelectedPos,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  getWorkspaceId,
  showToast,
  updateSelectedOrder,
  updateSelectedPos,
  useAppSelector,
  useCheckoutOrdersMutation,
  useDeleteFromActiveOrderMutation,
  useDeletePoFileMutation,
  useLazyGetEventsQuery,
  useUpdateDiscountAndPriceOrderMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import moment from 'moment';
import React, { Ref, forwardRef } from 'react';
import { CheckoutModal } from '../cart-stack';
import { ZONOAPPROUTES } from '../constants';
import { mapPoLineDataToComOrderDataLine } from '../helpers';
import { AddOrderDiscountModal, OrderLineDetailModal } from '../order-stack';
import {
  CartScreenModalGroupRefObject,
  CartSearchModalType,
  DiscountType,
  OrderDiscountLevel,
} from '../types';
import { SearchBottomSheetModal } from './search-modal';
import { Strings } from '../locales';

interface CartScreenModalGroupProps {
  navigation: any;
  checkoutSkuCount?: number;
}

export const CartScreenModalGroup = forwardRef(
  (
    props: CartScreenModalGroupProps,
    ref: Ref<CartScreenModalGroupRefObject>,
  ) => {
    const { navigation, checkoutSkuCount = 0 } = props;

    // Local state
    const [isDeleteModal, setIsDeleteModal] = React.useState<boolean>(false);
    const [deleteLines, setDeleteLines] = React.useState<POLineData[]>([]);
    const [deletePoId, setDeletePoId] = React.useState<string>('');
    const [selectedLine, setselectedLine] = React.useState<ComOrderDataLine>();
    const [selectedPoLine, setSelectedPoLine] = React.useState<POLineData>();
    const [cartSearchModalType, setCartSearchModalType] =
      React.useState<CartSearchModalType>(CartSearchModalType.SEARCH);

    // Modal references
    const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
    const checkoutModalRef = React.useRef<BottomSheetModal>(null);
    const searchModalRef = React.useRef<BottomSheetModal>(null);
    const orderLineDetailModalRef = React.useRef<BottomSheetModal>(null);
    const orderDiscountModalRef = React.useRef<BottomSheetModal>(null);

    // API hooks
    const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
    const [deleteManualOrder, manualOrderDeleteResponse] =
      useDeleteFromActiveOrderMutation();
    const [deletePo, deletePoResponse] = useDeletePoFileMutation();
    const [updatePriceOrDiscount] = useUpdateDiscountAndPriceOrderMutation();
    const [fetchEvents] = useLazyGetEventsQuery();

    // Redux selectors
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const currentTabConfig = useAppSelector(getTabsCurrentIndex);
    const workspaceId = useAppSelector(getWorkspaceId);
    const selectedPos = useAppSelector(getSelectedPos);

    // Current tab index
    const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
    const showCheckOutModal = () => {
      checkoutModalRef?.current?.present();
      setIsDeleteModal(false);
    };

    const hideCheckOutModal = () => {
      checkoutModalRef?.current?.dismiss();
    };

    const hideCongratulationsCartModal = () => {
      congratulationsCartModalRef?.current?.dismiss();
    };

    const showSearchModal = () => {
      setCartSearchModalType(CartSearchModalType.SEARCH);
      searchModalRef?.current?.present();
    };

    const showRemapModal = (poLine: POLineData) => {
      if (poLine?.productVariantId) {
        setCartSearchModalType(CartSearchModalType.REPLACE);
      } else {
        setCartSearchModalType(CartSearchModalType.REMAP);
      }
      setSelectedPoLine(poLine);
      searchModalRef?.current?.present();
    };

    const onUpdatePoLine = React.useCallback((poLine?: POLineData) => {
      setSelectedPoLine(poLine);
    }, []);

    const showOrderLineDetailModal = (data: POLines) => {
      if (currentTabIndex === 0) {
        const discount =
          Number(data?.linePrice || 0) - Number(data?.discountedLinePrice || 0);
        const temp: ComOrderDataLine = {
          sequence: '',
          skuCode: String(data.product?.sku),
          title: String(data.product?.name),
          moq: Number(data.product?.MOQ),
          quantity: Number(data.quantity),
          price: Number(data?.unitPriceWithTax || data?.unitPrice),
          newPrice: Number(data?.unitPriceWithTax || data?.unitPrice),
          total: Number(data?.linePriceWithTax),
          newQty: Number(data.quantity),
          productVariantId: Number(data.productVariantId),
          deleted: false,
          isEdited: false,
          promotionNames: [],
          discountedPrice: Number(data?.discountedUnitPriceWithTax),
          discountedTotal: Number(data?.discountedLinePriceWithTax),
          promotionIds: [String(data.promotionId)],
          discount,
          lineTax: (
            Number(data?.linePriceWithTax) - Number(data?.linePrice)
          ).toString(),
          ...(discount > 0
            ? {
                lineDiscount: {
                  discount: String(discount * 100),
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

    const checkoutSuccessNavigation = (order: CheckoutOrder) => {
      hideCongratulationsCartModal();
      navigation.navigate(ZONOAPPROUTES.CART_STACK, {
        screen: ZONOAPPROUTES.CART_SUCCESS_SCREEN,
        params: {
          data: { order, skuCount: checkoutSkuCount },
        },
      });
    };

    const showAddDiscountModal = (data: POLineData) => {
      setselectedLine(mapPoLineDataToComOrderDataLine(data));
      orderDiscountModalRef.current?.present();
    };

    React.useImperativeHandle(ref, () => ({
      onDeletePress,
      showSearchModal,
      onDeletePoFile,
      deletePoFileLineIdsInThePoFile,
      showCheckOutModal,
      showOrderLineDetailModal,
      showAddDiscountModal,
      showRemapModal,
    }));

    const onManualDelete = () => {
      deleteManualOrder({
        sellerWorkspaceId: String(selectedPrincipal?.principalWorkspaceId),
        customerId: String(selectedPrincipal?.inviteId),
        lines: deleteLines?.map((x) => ({
          orderId: x?.orderId,
          orderLineId: x?.orderLineId,
        })),
      });
    };

    const onPoFileDelete = () => {
      if (deleteLines.length > 0) {
        deletePo({
          workspaceId: String(selectedPrincipal.principalWorkspaceId),
          poFileLineIds: deleteLines?.map((x) => x?.poFileLineId || x.id),
          poFileId: deletePoId,
          customerId: String(selectedPrincipal?.inviteId),
        });
      } else {
        deletePo({
          workspaceId: String(selectedPrincipal.principalWorkspaceId),
          poFileId: deletePoId,
          customerId: String(selectedPrincipal?.inviteId),
        });
      }
    };

    const onDeletePress = (data: POLineData[]) => {
      setDeleteLines(data);
      showCheckOutModal();
      setIsDeleteModal(true);
    };

    function deletePoFileLineIdsInThePoFile<T>(data: T[], poFileId: string) {
      setDeleteLines(data as POLineData[]);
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
          sellerWorkspaceId: String(selectedPrincipal.principalWorkspaceId),
          customerId: String(selectedPrincipal?.inviteId),
          poFileIds: selectedPos,
        });
      }
    };

    const onApplyDiscount = (
      line: ComOrderDataLine,
      discountType: DiscountType,
      discount: number,
      orderDiscountType: OrderDiscountLevel,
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
        isDispatchPOFile: true,
      });
    };

    React.useEffect(() => {
      if (
        checkoutResponse?.isSuccess &&
        checkoutResponse.data &&
        checkoutResponse.data.orders?.length > 0
      ) {
        hideCheckOutModal();
        dispatch(updateSelectedOrder([]));
        checkoutSuccessNavigation(checkoutResponse.data?.orders?.[0]);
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
            message: Strings.FAILED_TO_CHECKOUT_ORDER,
            responseStatus: '',
            type: ErrorVariants.DANGER,
          }),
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
            message: Strings.ERROR_DELETING_MANUAL_ORDER,
            responseStatus: 'WARNING',
            type: ErrorVariants.DANGER,
          }),
        );
        hideCheckOutModal();
      }
    }, [manualOrderDeleteResponse]);

    React.useEffect(() => {
      if (deletePoResponse.isError) {
        dispatch(
          showToast({
            canDisplay: true,
            message: Strings.ERROR_DELETING_PO_FILE,
            responseStatus: 'WARNING',
            type: ErrorVariants.DANGER,
          }),
        );
        hideCheckOutModal();
      } else if (deletePoResponse.isSuccess) {
        dispatch(
          showToast({
            canDisplay: true,
            message: deletePoResponse.data.message,
            responseStatus: 'SUCCESS',
            type: ErrorVariants.SUCCESS,
          }),
        );
        hideCheckOutModal();
        if (
          _.isNil(deletePoResponse.originalArgs?.poFileLineIds) ||
          _.isEmpty(deletePoResponse.originalArgs?.poFileLineIds)
        ) {
          updateSelectedPos([]);
          navigation.navigate(ZONOAPPROUTES.CART_STACK, {
            screen: ZONOAPPROUTES.CART_SCREEN,
          });
        }
      }
      setDeletePoId('');
    }, [deletePoResponse]);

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

        <SearchBottomSheetModal
          ref={searchModalRef}
          remapLine={selectedPoLine!}
          onUpdatePoLine={onUpdatePoLine}
          searchType={cartSearchModalType}
          customerId={selectedPrincipal?.inviteId}
        />
        <OrderLineDetailModal
          ref={orderLineDetailModalRef}
          orderLine={selectedLine as ComOrderDataLine}
        />
        <AddOrderDiscountModal
          ref={orderDiscountModalRef}
          onApply={onApplyDiscount}
          orderDiscountType={OrderDiscountLevel.ITEM}
          data={selectedLine!}
        />
      </React.Fragment>
    );
  },
);
