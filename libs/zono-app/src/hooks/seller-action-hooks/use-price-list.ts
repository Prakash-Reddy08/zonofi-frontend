import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PriceProductListItem,
  clearProductId,
  dispatch,
  getCurrentChannel,
  getExpiryDate,
  getNewPricesListData,
  getPriceListSearchData,
  getUserData,
  getWorkspaceId,
  removeNewPriceData,
  store,
  updateExpiryDate,
  updateNewPriceData,
  updateShowLoader,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/chats-common';
import { AnimatedTextInputRef, MODAL_TYPES } from '../../types';
import { ZONOAPPROUTES } from '../../constants';

interface usePriceListProps {
  inputValue: string;
  onSuccess: (res?: any) => void;
  onError: (err?: any) => void;
}

export const usePriceList = (props: usePriceListProps) => {
  const { inputValue = '', onSuccess, onError } = props;

  // Refs
  const navigation = useNavigation();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const inputRef = useRef<AnimatedTextInputRef>(null);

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
  const [isEnabled, setIsEnabled] = useState(false);
  const [modalType, setModalType] = useState(MODAL_TYPES.SEND_PRICE);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);

  // Mutations
  const [searchPriceListAPI] = usePriceListSearchMutation();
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

  const onDismissSingle = useCallback(() => setOpen(false), []);
  const onConfirmSingle = useCallback((params: any) => {
    setOpen(false);
    setDate(params?.date);
    dispatch(updateExpiryDate(moment(params?.date).format('YYYY-MM-DD')));
  }, []);

  const onValueChange = () => {
    if (isEnabled) {
      dispatch(updateExpiryDate(''));
    }
    setIsEnabled(!isEnabled);
  };

  const onDatePress = () => setOpen(true);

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

  return {
    channel,
    scrollViewRef,
    selectAllProducts,
    setSelectAllProducts,
    priceListData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBack,
    onClosePress,
    isEnabled,
    setModalType,
    modalType,
    date,
    open,
    onDismissSingle,
    onConfirmSingle,
    onValueChange,
    onDatePress,
    onSendPriceList,
    inputRef,
  };
};
