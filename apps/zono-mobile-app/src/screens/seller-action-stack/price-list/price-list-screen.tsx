import { useCallback, useState } from 'react';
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
} from '@zonofi/zono-app';
import {
  PriceListState,
  dispatch,
  updateExpiryDate,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const [priceListStates, setPriceListStates] = useState<PriceListState>({
    inputValue: '',
    isEnabled: false,
    modalType: MODAL_TYPES.SEND_PRICE,
    date: undefined,
    open: false,
  });

  const {
    channel,
    scrollViewRef,
    selectAllProducts,
    setSelectAllProducts,
    priceListData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBackPress,
    onClosePress,
    onSendPriceList,
    priceListModalRef,
    onNextPress,
  } = usePriceList({ priceListStates, setPriceListStates });

  const onDismissSingle = useCallback(
    () =>
      setPriceListStates((prevState) => ({
        ...prevState,
        open: false,
      })),
    []
  );

  const onConfirmSingle = useCallback((params: any) => {
    setPriceListStates((prevState) => ({
      ...prevState,
      open: false,
      date: params?.date,
    })),
      dispatch(updateExpiryDate(moment(params?.date).format('YYYY-MM-DD')));
  }, []);

  const onValueChange = () => {
    if (priceListStates.isEnabled) {
      dispatch(updateExpiryDate(''));
    }
    setPriceListStates((prevState) => ({
      ...prevState,
      isEnabled: !priceListStates.isEnabled,
    }));
  };

  const onDatePress = () =>
    setPriceListStates((prevState) => ({
      ...prevState,
      open: true,
    }));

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
        onCrossPress={onBackPress}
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
          contentContainerStyle={[globalStyles.mT10, globalStyles.pB50]}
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
          setPriceListStates((prevState) => ({
            ...prevState,
            modalType: MODAL_TYPES.SEND_PRICE,
          }));
        }}
        onChangeText={(text: string) =>
          setPriceListStates((prevState) => ({
            ...prevState,
            inputValue: text,
          }))
        }
        onSendPriceList={onSendPriceList}
        inputValue={priceListStates.inputValue}
        onClose={() => {
          dispatch(updateExpiryDate(''));

          if (priceListStates.modalType === MODAL_TYPES.SEND_PRICE) {
            priceListModalRef.current?.close();
            setPriceListStates((prevState) => ({
              ...prevState,
              isEnabled: false,
              inputValue: '',
            }));
          } else {
            setPriceListStates((prevState) => ({
              ...prevState,
              modalType: MODAL_TYPES.SEND_PRICE,
            }));
          }
        }}
        onSelectInstruction={() =>
          setPriceListStates((prevState) => ({
            ...prevState,
            modalType: MODAL_TYPES.SELECT_INSTRUCTION,
          }))
        }
        modalType={priceListStates.modalType}
        onDone={(item) => {
          setPriceListStates((prevState) => ({
            ...prevState,
            inputValue: item.label,
            modalType: MODAL_TYPES.SEND_PRICE,
          }));
        }}
        isEnabled={priceListStates.isEnabled}
        onValueChange={onValueChange}
        onDatePress={onDatePress}
        date={priceListStates.date}
        onDismissSingle={onDismissSingle}
        onConfirmSingle={onConfirmSingle}
        visible={priceListStates.open}
      />
    </View>
  );
};
