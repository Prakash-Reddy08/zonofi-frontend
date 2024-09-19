import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import {
  PriceProductListItem,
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
  updateShowLoader,
  useAppSelector,
  usePriceListSearchMutation,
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
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
}

export const usePriceList = (props: usePriceListProps) => {
  const { inputValue = '', setInputValue } = props;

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

  // Mutations
  const [searchPriceListAPI, searchPriceListAPIResponse] =
    usePriceListSearchMutation();
  const { publishBotMessage } = usePublishMessage();

  // Effects
  useEffect(() => {
    searchPriceListAPI({
      customerId: channel?.customerId || '',
      sellerWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
    });
  }, [channel]);

  useEffect(() => {
    if (priceListSearchData?.products?.length > 0) {
      const newProducts = priceListSearchData.products.map((product: any) => {
        const { name, productVariantId, PTR, price, cfas, sku, productId } =
          product?.productVariants?.[0] || {};
        return {
          productId,
          name,
          productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
          cfas: cfas || [],
          sku,
          oldPtr: Number((PTR ?? 0) / 100),
        };
      });
      setPriceListData(newProducts);
    } else {
      onSearchClick();
    }
  }, [priceListSearchData]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => backHandler.remove();
  }, []);

  // Callbacks
  const onBackPress = () => {
    dispatch(removeNewPriceData());
    dispatch(clearProductId());
    if (navigation.canGoBack()) {
      navigation.goBack();
      return true;
    }
    return false;
  };

  const handleNewPriceChange = useCallback(
    (product: PriceProductListItem, newPtr: string) => {
      const updatedList = priceListData.map((item) =>
        item.productVariantId === product.productVariantId
          ? { ...item, ptr: Number(newPtr) }
          : item
      );
      setPriceListData(updatedList);

      if (Number(newPtr) !== product.oldPtr) {
        dispatch(
          updateNewPriceData({
            ...product,
            ptr: Number(newPtr),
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
    if (priceListSearchData?.priceList?.cfas?.length > 0) {
      cfaIdsData = priceListSearchData.priceList.cfas.map(
        (item: any) => item.id
      );
    } else {
      newPricesListData.forEach((item) => {
        const cfaIds = item.cfas.map((cfa) => cfa.cfaId);
        cfaIdsData = cfaIdsData.concat(cfaIds);
      });
    }
    cfaIdsData = [...new Set(cfaIdsData)];

    const newPriceListItems = newPricesListData.map((item) => ({
      productVariantId: item?.productVariantId,
      name: item?.name,
      ptr: item?.ptr,
      pts: item?.pts,
      sku: item?.sku,
    }));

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
        instructions: inputValue,
        globalPriceListId: priceListSearchData?.priceList?.globalPriceListId,
        exclusivePriceListId:
          priceListSearchData?.priceList?.exclusivePriceListId,
        inviteId: channel?.customerId,
        cfaIds: cfaIdsData,
        priceListItems: newPriceListItems,
        isGlobal: selectAllProducts,
      },
    };

    publishBotMessage(
      workspaceId || channel?.sellerWorkspaceId,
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
    dispatch(removeNewPriceData());
    dispatch(clearProductId());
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
    dispatch(clearPriceListSearchData());
    dispatch(updateShowLoader(false));
    dispatch(updateExpiryDate(''));
    dispatch(removeNewPriceData());
    dispatch(clearProductId());
    setInputValue('');
    priceListModalRef.current?.close();
  };

  const onSuccess = (res: any) => {
    handleCommonActions();
    priceListModalRef.current?.close();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const onError = (err: any) => {
    handleCommonActions();
    priceListModalRef.current?.close();
    dispatch(
      showToast({
        canDisplay: true,
        message: Strings.SOMETHING_WENT_WRONG,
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
    loading: searchPriceListAPIResponse.isLoading,
  };
};
