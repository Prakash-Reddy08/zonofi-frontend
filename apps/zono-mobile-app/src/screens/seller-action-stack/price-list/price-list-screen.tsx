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
  ListShimmerLoader,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import { dispatch, updateExpiryDate } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const [inputValue, setInputValue] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [modalType, setModalType] = useState(MODAL_TYPES.SEND_PRICE);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);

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
    loading,
  } = usePriceList({ inputValue, setInputValue });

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

      {loading ? (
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
          setInputValue('');
          setIsEnabled(false);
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
