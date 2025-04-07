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
  usePriceList,
  PriceListConfigModal,
  MODAL_TYPES,
  NextActionButton,
  ListShimmerLoader,
  ACTUAL_HEIGHT,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  PriceListMobileState,
  dispatch,
  updateExpiryDate,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '@zonofi/zono-app';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import moment from 'moment';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const [priceListStates, setPriceListStates] = useState<PriceListMobileState>({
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
    showLockedCustomerMsg,
    isLoading,
  } = usePriceList({ priceListStates, setPriceListStates });

  const updatePriceListState = useCallback(
    (updates: Partial<PriceListMobileState>) => {
      setPriceListStates((prevState) => ({ ...prevState, ...updates }));
    },
    []
  );

  const onDismissSingle = useCallback(() => {
    updatePriceListState({ open: false });
  }, [updatePriceListState]);

  const onConfirmSingle = useCallback(
    (params: any) => {
      updatePriceListState({
        open: false,
        date: params?.date,
      });
      dispatch(updateExpiryDate(moment(params?.date).format('YYYY-MM-DD')));
    },
    [updatePriceListState]
  );

  const onValueChange = () => {
    if (priceListStates.isEnabled) {
      dispatch(updateExpiryDate(''));
    }
    updatePriceListState({ isEnabled: !priceListStates.isEnabled });
  };

  const onDatePress = () => updatePriceListState({ open: true });

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_PRICE_LIST_TO}
        onCrossPress={onBackPress}
        subHeaderText={`${Strings.THREADS} / ${channel?.channelName}`}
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
            {` ${channel?.channelName}. `}
          </Text>{' '}
          {Strings.PLEASE_CHECK_BOX}
        </Text>
      </TouchableOpacity>
      {isLoading ? (
        <ListShimmerLoader
          height={ACTUAL_HEIGHT * 0.15}
          width={ACTUAL_WIDTH * 0.92}
          listItemCount={8}
        />
      ) : (
        <>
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
          <NextActionButton
            leftText={`${
              newPricesListData.length > 9
                ? newPricesListData.length
                : `0${newPricesListData.length}`
            } of ${
              priceListData.length > 9
                ? priceListData.length
                : `0${priceListData.length}`
            } ${Strings.MODIFIED}`}
            rightActionText={Strings.NEXT}
            onNextActionPress={
              channel?.isLockedCustomer ? showLockedCustomerMsg : onNextPress
            }
            showLoader={false}
          />
        </>
      )}

      <PriceListConfigModal
        ref={priceListModalRef}
        onBackdropPress={() => {
          priceListModalRef.current?.close();
          updatePriceListState({
            modalType: MODAL_TYPES.SEND_PRICE,
            isEnabled: false,
            inputValue: '',
          });
        }}
        onChangeText={(text: string) =>
          updatePriceListState({ inputValue: text })
        }
        onSendPriceList={onSendPriceList}
        inputValue={priceListStates.inputValue}
        onClose={() => {
          dispatch(updateExpiryDate(''));

          if (priceListStates.modalType === MODAL_TYPES.SEND_PRICE) {
            priceListModalRef.current?.close();
            updatePriceListState({
              isEnabled: false,
              inputValue: '',
            });
          } else {
            updatePriceListState({ modalType: MODAL_TYPES.SEND_PRICE });
          }
        }}
        onSelectInstruction={() =>
          updatePriceListState({ modalType: MODAL_TYPES.SELECT_INSTRUCTION })
        }
        modalType={priceListStates.modalType}
        onDone={(item) => {
          updatePriceListState({
            inputValue: item.label,
            modalType: MODAL_TYPES.SEND_PRICE,
          });
        }}
        isEnabled={priceListStates.isEnabled}
        onValueChange={onValueChange}
        onDatePress={onDatePress}
        date={priceListStates.date}
        onDismissSingle={onDismissSingle}
        onConfirmSingle={onConfirmSingle}
        visible={priceListStates.open}
      />
    </ScreenWrapper>
  );
};
