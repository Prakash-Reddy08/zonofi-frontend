import { useEffect, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import {
  PriceProductListItem,
  dispatch,
  getCurrentChannel,
  getNewPricesListData,
  getPriceListSearchData,
  getWorkspaceId,
  removeNewPriceData,
  updateNewPriceData,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  ZONOAPPROUTES,
  CustomerProductList,
  CustomButton,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const priceListSearchData = useAppSelector(getPriceListSearchData);
  const newPricesListData = useAppSelector(getNewPricesListData);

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
  }, []);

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

  const onSearchClick = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
      screen: ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN,
    });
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

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_PRICE_LIST}
        onCrossPress={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channel.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        onSearchClick={onSearchClick}
      />
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.pV12,
          globalStyles.pR16,
          globalStyles.flexRowAlCenter,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        onPress={() => setSelectAllProducts(!selectAllProducts)}
      >
        <Icon
          type={'material'}
          name={selectAllProducts ? 'check-box' : 'check-box-outline-blank'}
          size={18}
          color={
            selectAllProducts
              ? colors['lightTheme'].secondaryBlack
              : colors['lightTheme'].textSecondaryGRey
          }
          style={[globalStyles.pH20]}
        />
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            {
              color: colors['lightTheme'].secondaryBlack,
              flexShrink: 1,
            },
          ]}
        >
          {Strings.CURRENT_PRICES}
          <Text style={[globalStyles.ttHovesMedium12]}>
            {` ${channel.channelName}. `}
          </Text>{' '}
          {Strings.PLEASE_CHECK_BOX}
        </Text>
      </TouchableOpacity>
      <KeyboardAwareScrollView
        ref={scrollViewRef}
        keyboardShouldPersistTaps={'handled'}
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
      >
        <FlatList
          data={priceListData}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <CustomerProductList
              item={item}
              index={index}
              isDisabled
              requireCheckBox={false}
              priceEditable
              requireClose
              onChangeText={handleNewPriceChange}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[globalStyles.mT10]}
        />
      </KeyboardAwareScrollView>

      {newPricesListData.length > 0 && (
        <CustomButton
          countText={`${
            newPricesListData.length > 9
              ? `0${newPricesListData.length}`
              : newPricesListData.length
          } of ${priceListData.length} Modified`}
          titleText={Strings.NEXT}
          onButtonPress={() => {}}
          showLoader={false}
        />
      )}
    </View>
  );
};
