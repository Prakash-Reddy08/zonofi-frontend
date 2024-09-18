import { useCallback, useRef, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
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
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import uuid from 'react-native-uuid';
import moment from 'moment';
import { usePublishMessage } from '@zonofi/chats-common';
import {
  dispatch,
  showToast,
  updateShowLoader,
} from '@zonofi/seller-rtk-store';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const {
    channel,
    scrollViewRef,
    selectAllProducts,
    setSelectAllProducts,
    priceListData,
    priceListSearchData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBack,
    workspaceId,
    userInviteId,
    onClosePress,
  } = usePriceList();

  const priceListModalRef = useRef<BottomSheetModal>(null);

  const onNextPress = () => {
    priceListModalRef.current?.present();
  };

  const [isEnabled, setIsEnabled] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [modalType, setModalType] = useState(MODAL_TYPES.SEND_PRICE);

  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);

  const onDismissSingle = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const onConfirmSingle = useCallback(
    (params: any) => {
      setOpen(false);
      setDate(params?.date);
    },
    [setOpen, setDate]
  );

  const { publishBotMessage } = usePublishMessage();

  const onSendPriceList = () => {
    dispatch(updateShowLoader(true));
    let cfaIdsData: string[] = [];
    if (priceListSearchData?.data?.priceList?.cfas?.length > 0) {
      cfaIdsData = priceListSearchData?.data?.priceList?.cfas.map(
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
        endDate: date ? date?.format('YYYY-MM -DD') : null,
        instructions: inputVal,

        globalPriceListId:
          priceListSearchData?.data?.priceList?.globalPriceListId,
        exclusivePriceListId:
          priceListSearchData?.data?.priceList?.exclusivePriceListId,
        inviteId: channel?.customerId,
        cfaIds: cfaIdsData,
        priceListItems: newPriceListItems,
        isGlobal: selectAllProducts,
      },
    };

    // publishBotMessage(
    //   //@ts-ignore
    //   workspaceId || channel?.sellerWorkspaceId,
    //   body,
    //   onSuccess,
    //   onError
    // );
  };

  const onSuccess = () => {
    dispatch(updateShowLoader(false));
    priceListModalRef.current?.close();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const onError = () => {
    dispatch(updateShowLoader(false));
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
          } Modified`}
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
        onChangeText={(text: string) => setInputVal(text)}
        onValueChange={() => setIsEnabled(!isEnabled)}
        isEnabled={isEnabled}
        onSendPriceList={onSendPriceList}
        inputValue={inputVal}
        onClose={() => {
          modalType === MODAL_TYPES.SEND_PRICE
            ? priceListModalRef.current?.close()
            : setModalType(MODAL_TYPES.SEND_PRICE);
        }}
        onSelectInstruction={() => setModalType(MODAL_TYPES.SELECT_INSTRUCTION)}
        modalType={modalType}
        onDone={(item) => {
          setInputVal(item.label);
          setModalType(MODAL_TYPES.SEND_PRICE);
        }}
        onDismissSingle={onDismissSingle}
        onConfirmSingle={onConfirmSingle}
        visible={open}
        date={date}
        onDatePress={() => setOpen(true)}
      />
    </View>
  );
};
