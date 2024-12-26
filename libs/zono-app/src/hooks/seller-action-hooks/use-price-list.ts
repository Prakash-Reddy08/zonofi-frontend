import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PriceListMobileState,
  PriceProductListItem,
  ProductInPriceListSearchResponse,
  clearPriceListSearchData,
  clearProductId,
  dispatch,
  getCurrentChannel,
  getExpiryDate,
  getNewPricesListData,
  getPriceListSearchData,
  getUserData,
  getWorkspaceId,
  removeNewPriceData,
  showToast,
  store,
  updateExpiryDate,
  updateNewPriceData,
  updateProductId,
  updateShowLoader,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/chats-common';
import { ErrorVariants } from '../../types';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface usePriceListProps {
  priceListStates?: {
    inputValue: string;
    isEnabled: boolean;
    modalType: string;
    date?: Date;
    open: boolean;
  };
  setPriceListStates: React.Dispatch<
    React.SetStateAction<PriceListMobileState>
  >;
}

export const usePriceList = (props: usePriceListProps) => {
  const { priceListStates, setPriceListStates } = props;

  // Refs
  const navigation = useNavigation();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const priceListModalRef = useRef<BottomSheetModal>(null);

  // Selectors
  const channel = getCurrentChannel(store.getState());
  const workspaceId = useAppSelector(getWorkspaceId);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const newPricesListData = useAppSelector(getNewPricesListData);
  const userInviteId = useAppSelector(getUserData)?.inviteId;
  const expiryDate = useAppSelector(getExpiryDate);

  // States
  const [selectAllProducts, setSelectAllProducts] = useState(false);
  const [priceListData, setPriceListData] = useState<PriceProductListItem[]>(
    []
  );

  const { publishBotMessage } = usePublishMessage();

  useEffect(() => {
    const priceListSearchDataCall = () => {
      if (priceListSearchData?.products?.length > 0) {
        const newProducts = priceListSearchData.products.map(
          (product: ProductInPriceListSearchResponse) => {
            const {
              name,
              productVariantId,
              PTR,
              price,
              cfas,
              sku,
              productId,
              assets,
            } = product?.productVariants?.[0] || {};
            dispatch(updateProductId(Number(productVariantId)));

            return {
              productId,
              name,
              productVariantId: Number(productVariantId),
              ptr: Number((PTR ?? 0) / 100),
              pts: Number((price ?? 0) / 100),
              cfas: cfas || [],
              sku,
              oldPts: Number((price ?? 0) / 100),
              assets,
            };
          }
        );
        setPriceListData(newProducts);
      } else {
        onSearchClick();
      }
      dispatch(updateShowLoader(false));
    };

    priceListSearchDataCall();
  }, [priceListSearchData]);

  useEffect(() => {
    return () => {
      dispatch(removeNewPriceData());
      dispatch(clearProductId());
    };
  }, []);

  const handleNewPriceChange = useCallback(
    (product: PriceProductListItem, newPtr: string) => {
      const updatedList = priceListData.map((item) =>
        item.productVariantId === product.productVariantId
          ? { ...item, pts: Number(newPtr) }
          : item
      );
      setPriceListData(updatedList);

      if (Number(newPtr) !== product.oldPts) {
        dispatch(
          updateNewPriceData({
            ...product,
            pts: Number(newPtr),
          })
        );
      } else {
        dispatch(removeNewPriceData(product.productVariantId));
      }
    },
    [priceListData]
  );

  const onSendPriceList = () => {
    dispatch(updateShowLoader(true));

    let cfaIdsData: string[] = [];
    const newPriceListItems: PriceProductListItem[] = [];
    if (
      priceListSearchData?.priceList &&
      priceListSearchData?.priceList?.cfas?.length > 0
    ) {
      cfaIdsData = priceListSearchData.priceList.cfas.map((item) => item.id);
    } else {
      newPricesListData.forEach((item) => {
        const cfaIds = item?.cfas?.map((cfa) => cfa.cfaId);
        cfaIdsData = cfaIdsData.concat(cfaIds);
      });
    }
    cfaIdsData = [...new Set(cfaIdsData)];

    priceListSearchData.products.forEach((product) => {
      product.productVariants.forEach((variant) => {
        const newPriceItem = newPricesListData.find(
          (newItem) => newItem?.productVariantId === variant?.id
        );

        if (newPriceItem) {
          newPriceListItems.push({
            productVariantId: newPriceItem.productVariantId,
            name: newPriceItem.name,
            ptr: newPriceItem.ptr,
            pts: newPriceItem.pts,
            sku: newPriceItem.sku,
          });
        } else {
          newPriceListItems.push({
            productVariantId: variant.id,
            name: variant.name,
            ptr: Number((variant.PTR ?? 0) / 100),
            pts: Number((variant.price ?? 0) / 100),
            sku: variant.sku,
          });
        }
      });
    });

    const body = {
      type: 'send_price_list',
      intent: 'price_list',
      conversation: { id: uuid.v4() },
      channelId: channel?.id,
      inviteId: channel?.customerId,
      workspaceId,
      sellerInviteId: userInviteId,
      text: 'send PriceList Request',
      sendPriceListRequest: {
        startDate: moment().format('YYYY-MM-DD'),
        endDate: expiryDate || null,
        instructions: priceListStates?.inputValue,
        globalPriceListId: priceListSearchData?.priceList?.globalPriceListId,
        exclusivePriceListId:
          priceListSearchData?.priceList?.exclusivePriceListId,
        inviteId: channel?.customerId,
        cfaIds: cfaIdsData,
        priceListItems: newPriceListItems,
        isGlobal: selectAllProducts,
        updateAvailablePriceList: selectAllProducts,
      },
    };

    publishBotMessage(
      String(workspaceId) || String(channel?.sellerWorkspaceId),
      body,
      onSuccess,
      onError
    );
  };

  const onSearchClick = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN,
    });
  };

  const onBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onClosePress = (item: PriceProductListItem) => {
    const updatedList = priceListData.filter(
      (product) => product.productVariantId !== item.productVariantId
    );
    setPriceListData(updatedList);
    dispatch(removeNewPriceData(item.productVariantId));
  };

  const onNextPress = () => {
    priceListModalRef.current?.present();
  };

  const handleCommonActions = () => {
    priceListModalRef.current?.close();
    dispatch(clearPriceListSearchData());
    dispatch(updateShowLoader(false));
    dispatch(updateExpiryDate(''));
    dispatch(removeNewPriceData());
    dispatch(clearProductId());
    setPriceListStates((prevState) => ({
      ...prevState,
      inputValue: '',
    }));
  };

  const onSuccess = () => {
    priceListModalRef.current?.close();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    handleCommonActions();
  };

  const onError = () => {
    handleCommonActions();
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

  const showLockedCustomerMsg = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: `${channel?.channelName ?? 'customer'} is Locked`,
        responseStatus: 'Warning',
        type: ErrorVariants.WARNING,
      })
    );
  };

  return {
    channel,
    scrollViewRef,
    selectAllProducts,
    setSelectAllProducts,
    priceListData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBackPress: onBack,
    onClosePress,
    onSendPriceList,
    priceListModalRef,
    onNextPress,
    showLockedCustomerMsg,
  };
};
