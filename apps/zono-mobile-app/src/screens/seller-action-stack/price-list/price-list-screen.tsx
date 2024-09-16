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
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { SellerActionStackNavProps } from '../../../navigation';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const PriceListScreen: React.FC<
  SellerActionStackNavProps<'PriceListScreen'>
> = ({ navigation }) => {
  const {
    channel,
    scrollViewRef,
    selectAllProducts,
    setSelectAllProducts,
    priceListData,
    handleNewPriceChange,
    onSearchClick,
    newPricesListData,
    onBack,
  } = usePriceList();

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
          onButtonPress={() => {}}
          showLoader={false}
        />
      )}
    </View>
  );
};
