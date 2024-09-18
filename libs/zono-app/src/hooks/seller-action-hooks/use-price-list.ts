import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatedTextInputRef,
  MODAL_TYPES,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import {
  PriceProductListItem,
  dispatch,
  getCurrentChannel,
  getExpiryDate,
  getNewPricesListData,
  getPriceListSearchData,
  getUserData,
  getWorkspaceId,
  removeNewPriceData,
  updateExpiryDate,
  updateNewPriceData,
  updateShowLoader,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { usePublishMessage } from '@zonofi/chats-common';
import uuid from 'react-native-uuid';
import moment from 'moment';

interface usePriceListProps {
  inputValue: string;
  onSuccess: (res?: any) => void;
  onError: (err?: any) => void;
}

export const usePriceList = (props: usePriceListProps) => {
  const { inputValue = '', onSuccess, onError } = props;

  const navigation = useNavigation();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);
  const inputRef = useRef<AnimatedTextInputRef>(null);

  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const newPricesListData = useAppSelector(getNewPricesListData);
  const userInviteId = useAppSelector(getUserData)?.inviteId;
  const expiryDate = useAppSelector(getExpiryDate);

  const [selectAllProducts, setSelectAllProducts] = useState(false);
  const [priceListData, setPriceListData] = useState<PriceProductListItem[]>(
    []
  );
  const [isEnabled, setIsEnabled] = useState(false);
  const [modalType, setModalType] = useState(MODAL_TYPES.SEND_PRICE);

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const [searchPriceListAPI] = usePriceListSearchMutation();
  const { publishBotMessage } = usePublishMessage();

  useEffect(() => {
    searchPriceListAPI({
      customerId: channel?.customerId || '',
      sellerWorkspaceId: channel?.sellerWorkspaceId || workspaceId,
    });
  }, [channel, workspaceId, searchPriceListAPI]);

  useEffect(() => {
    if (priceListSearchData?.products?.length > 0) {
      const newProducts = priceListSearchData.products.map((product: any) => {
        const { name, productVariantId, PTR, price, cfas, sku, productId } =
          product?.productVariants?.[0] || {};
        return {
          productId: productId,
          name: name,
          productVariantId: productVariantId,
          ptr: Number((PTR ?? 0) / 100),
          pts: Number((price ?? 0) / 100),
          cfas: cfas || [],
          sku: sku,
          oldPtr: Number((PTR ?? 0) / 100),
        };
      });
      setPriceListData(newProducts);
    }
  }, [priceListSearchData]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );
    return () => {
      backHandler.remove();
    };
  }, []);

  const onBackPress = () => {
    dispatch(removeNewPriceData());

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
    [priceListData, dispatch]
  );

  const onDismissSingle = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const onConfirmSingle = useCallback(
    (params: any) => {
      setOpen(false);
      setDate(params?.date);
      dispatch(updateExpiryDate(moment(params?.date).format('YYYY-MM-DD')));
    },
    [setOpen, setDate]
  );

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

    if (
      priceListSearchData?.priceList?.cfas &&
      priceListSearchData.priceList.cfas.length > 0
    ) {
      cfaIdsData = priceListSearchData.priceList.cfas.map(
        (item: any) => item.id
      );
    } else {
      newPricesListData.forEach((item) => {
        const cfaIds = item.cfas.map((cfa) => cfa.cfaId);
        cfaIdsData = cfaIdsData.concat(cfaIds);
      });
    }

    cfaIdsData = cfaIdsData.filter(
      (item, index) => cfaIdsData.indexOf(item) === index
    );

    const newPriceListItems = newPricesListData.map((item) => {
      const newItem = {
        productVariantId: item?.productVariantId,
        name: item?.name,
        ptr: item?.ptr,
        pts: item?.pts,
        sku: item?.sku,
      };
      return newItem;
    });

    const body = {
      type: 'send_price_list',
      intent: 'price_list',
      conversation: { id: uuid.v4() },
      channelId: channel?.id,
      inviteId: channel?.customerId,
      workspaceId: workspaceId,
      sellerInviteId: userInviteId,
      text: 'send PriceList Request',
      sendPriceListRequest: {
        startDate: moment().format('YYYY-MM-DD'),
        endDate: expiryDate ? expiryDate : null,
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

    console.log('body---------<>>', body);
    publishBotMessage(
      //@ts-ignore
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
