import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, FlatList, TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Divider,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  CustomerProductList,
  CustomButton,
  usePriceList,
  PriceListConfigModal,
  MODAL_TYPES,
  ZONOAPPROUTES,
  ErrorVariants,
  ListShimmerLoader,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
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
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { usePublishMessage } from '@zonofi/chats-common';
import moment from 'moment';
import uuid from 'react-native-uuid';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const [inputValue, setInputValue] = useState('');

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

  const priceListModalRef = useRef<BottomSheetModal>(null);

  const onNextPress = () => {
    priceListModalRef.current?.present();
  };

  const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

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
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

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
    if (
      priceListSearchData?.priceList &&
      priceListSearchData?.priceList?.cfas?.length > 0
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
      workspaceId || (channel?.sellerWorkspaceId as string),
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

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_PRICE_LIST_TO}
        onCrossPress={onBack}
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

      {searchPriceListAPIResponse.isLoading || loading ? (
        <ListShimmerLoader
          paddingTop={10}
          height={ACTUAL_HEIGHT * 0.1}
          width={ACTUAL_WIDTH * 0.9}
        />
      ) : (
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
                onClosePress={() => onClosePress(item)}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.mT10]}
          />
        </KeyboardAwareScrollView>
      )}

      {newPricesListData.length > 0 && (
        <CustomButton
          countText={`${
            newPricesListData.length > 9
              ? newPricesListData.length
              : `0${newPricesListData.length}`
          } of ${
            priceListData.length > 9
              ? priceListData.length
              : `0${priceListData.length}`
          } ${Strings.MODIFIED}`}
          titleText={Strings.NEXT}
          onButtonPress={onNextPress}
          showLoader={false}
        />
      )}

      <PriceListConfigModal
        ref={priceListModalRef}
        onBackdropPress={() => {
          priceListModalRef.current?.close();
          setModalType(MODAL_TYPES.SEND_PRICE);
        }}
        onChangeText={(text: string) => setInputValue(text)}
        onSendPriceList={onSendPriceList}
        inputValue={inputValue}
        onClose={() => {
          dispatch(updateExpiryDate(''));
          modalType === MODAL_TYPES.SEND_PRICE
            ? priceListModalRef.current?.close()
            : setModalType(MODAL_TYPES.SEND_PRICE);
        }}
        onSelectInstruction={() => setModalType(MODAL_TYPES.SELECT_INSTRUCTION)}
        modalType={modalType}
        onDone={(item) => {
          setInputValue(item.label);
          setModalType(MODAL_TYPES.SEND_PRICE);
        }}
        isEnabled={isEnabled}
        onValueChange={onValueChange}
        onDatePress={onDatePress}
        date={date}
        onDismissSingle={onDismissSingle}
        onConfirmSingle={onConfirmSingle}
        visible={open}
      />
    </View>
  );
};
