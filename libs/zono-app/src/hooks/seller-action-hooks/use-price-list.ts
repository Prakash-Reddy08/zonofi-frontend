import { useEffect, useRef, useState } from 'react';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import {
  PriceProductListItem,
  dispatch,
  getCurrentChannel,
  getNewPricesListData,
  getPriceListSearchData,
  getUserInviteId,
  getWorkspaceId,
  removeNewPriceData,
  updateNewPriceData,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { BackHandler } from 'react-native';

export const usePriceList = () => {
  const navigation = useNavigation();
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const newPricesListData = useAppSelector(getNewPricesListData);
  const userInviteId = useAppSelector(getUserInviteId);

  const [selectAllProducts, setSelectAllProducts] = useState(false);
  const [priceListData, setPriceListData] = useState<PriceProductListItem[]>(
    []
  );
  const [searchPriceListAPI] = usePriceListSearchMutation();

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

  const handleNewPriceChange = (
    product: PriceProductListItem,
    newPtr: string
  ) => {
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
    priceListSearchData,
    setSelectAllProducts,
    priceListData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBack,
    workspaceId,
    userInviteId,
    onClosePress,
  };
};
