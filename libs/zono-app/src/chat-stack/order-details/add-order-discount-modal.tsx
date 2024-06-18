import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { getCalculatedAmount } from '@zonofi/common';
import { camelCase, startCase } from 'lodash';
import React, {
  Ref,
  useCallback,
  useMemo
} from 'react';
import {
  Keyboard,
  KeyboardEventListener,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { BottomSheetModalWrapper } from '../../common';
import { Strings } from '../../constants';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';
import { DiscountType, OrderData, OrderDataLine } from '../../types';
interface AddOrderDiscountModalProps {
  // itemLevel || orderLevel
  orderDiscountType: string;
  data: OrderDataLine;
  orderSummary: OrderData;
  onApply: (
    line: OrderDataLine,
    discountType: DiscountType,
    discount: number
  ) => void;
}

export interface AddOrderDiscountModalHandle {
  present: () => void;
  close: () => void;
}
const formatNumberWithCommas = (number: number): string => {
  return number.toString().replace(/\B(?=(\d{2})+(?!\d))/g, ',');
};

export const AddOrderDiscountModal = React.forwardRef(
  (
    {
      onApply,
      data,
      orderSummary,
      orderDiscountType,
    }: AddOrderDiscountModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const [discountType, setDiscountType] =
      React.useState<DiscountType>('percent');
    const [discountValue, setDiscountValue] = React.useState('');
    const [isKeyboardVisible, setKeyboardVisible] = React.useState(false);
    const handleClosePress = useCallback(() => {
      ref.current?.close();
    }, []);

    const snapPoints = useMemo(
      () => (isKeyboardVisible ? ['100%'] : ['75%']),
      [isKeyboardVisible]
    );

    const onChangeDiscountType = (discountType: DiscountType) => {
      setDiscountValue('');
      setDiscountType(discountType);
    };

    const handleApply = () => {
      onApply(data, discountType, Number(discountValue));
      handleClosePress();
    };

    const newPrice = React.useMemo(() => {
      if (discountType === 'percent') {
        return data?.price - (data?.price * Number(discountValue)) / 100;
      }

      return data?.price - Number(discountValue);
    }, [data, discountValue, discountType]);

    const actions = [
      {
        textColor: colors['lightTheme'].primaryTextBlack,
        bgColor: colors['lightTheme'].grayishblue,
        text: Strings.CANCEL,
        onPress: handleClosePress,
      },
      {
        textColor: colors['lightTheme'].white,
        bgColor: colors['lightTheme'].black,
        text: Strings.APPLY,
        onPress: handleApply,
      },
    ];

    const estimate = [
      {
        text: Strings.OLD_PRICE,
        value: `₹${data?.price}`,
      },
      {
        text: `${
          discountType === 'percent' ? `${discountValue}%` : `₹${discountValue}`
        } Discount`,
        value: `${
          discountType === 'percent' && discountValue
            ? `₹${(data?.price * Number(discountValue)) / 100}`
            : `₹${discountValue}`
        }`,
        valColor: colors['lightTheme'].limeGreen,
        textColor: colors['lightTheme'].limeGreen,
        sign: '- ',
        isDivider: true,
      },
      {
        text: Strings.QUANTITY,
        value: `₹${newPrice}`,
        sign: '= ',
      },
      {
        text: Strings.QUANTITY,
        value: data?.quantity,
        sign: 'x ',
        isDivider: true,
      },
      {
        text: Strings.INLINE_PRICE,
        value: `₹${formatNumberWithCommas(data?.newQty * newPrice)}`,
        sign: '= ',
        color: colors['lightTheme'].primaryTextBlack,
      },
    ];

    React.useEffect(() => {
      const onKeyboardShow: KeyboardEventListener = () =>
        setKeyboardVisible(true);
      const onKeyboardHide: KeyboardEventListener = () =>
        setKeyboardVisible(false);

      const showListener = Keyboard.addListener(
        'keyboardDidShow',
        onKeyboardShow
      );
      const hideListener = Keyboard.addListener(
        'keyboardDidHide',
        onKeyboardHide
      );

      return () => {
        showListener.remove();
        hideListener.remove();
      };
    }, []);
    return (
      <BottomSheetModalWrapper
        ref={ref}
        hasBlur={false}
        snapPoints={snapPoints}
        containerStyle={globalStyles.blurBackgroundStyle}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            globalStyles.flexColJcSpaceBetn,
            globalStyles.mB16,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {orderDiscountType === 'itemLevel'
              ? Strings.ADD_ITEM_LEVEL_DISC
              : Strings.ADD_ORDER_LEVEL_DISC}
          </Text>
          <View
            style={[
              globalStyles.flexColJcSpaceBetn,
              globalStyles.borderRd12,
              globalStyles.borderWidth1,
              globalStyles.p16,
              {
                borderColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
          >
            {orderDiscountType === 'itemLevel' ? (
              <ItemLevelDiscountSummary data={data} />
            ) : (
              <OrderLedgerDetails
                legderData={{
                  totalOrderValue:
                    Number(orderSummary?.total) +
                    Number(orderSummary?.discount),
                  schemeSavings: Number(orderSummary?.discount),
                  grossOrderValue: Number(orderSummary?.total),
                  netOrderValue: Number(orderSummary?.totalWithTax),
                  tax: Number(orderSummary?.tax),
                }}
                headerTextStyle={[globalStyles.pV0]}
                dividerStyle={[globalStyles.mB16]}
              />
            )}
            <View style={[globalStyles.gap24]}>
              <View style={globalStyles.gap4}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {Strings.DISCOUNT_INFO_LABEL}
                </Text>
                <View
                  style={[
                    globalStyles.flexRow,
                    globalStyles.alignItemsCenter,
                    globalStyles.borderWidth1,
                    globalStyles.borderRd8,
                    {
                      borderColor: colors['lightTheme'].textSecondary,
                    },
                  ]}
                >
                  <View
                    style={[
                      globalStyles.pV2,
                      globalStyles.pH6,
                      globalStyles.flexRow,
                      globalStyles.borderRdLeft8,
                      {
                        borderRightColor: colors['lightTheme'].grayishblue,
                        backgroundColor: colors['lightTheme'].cloudedPearl,
                        borderRightWidth: 1,
                      },
                    ]}
                  >
                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        discountType === 'direct' && styles.selectedButton,
                      ]}
                      onPress={() => onChangeDiscountType('direct')}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium18,
                          discountType === 'direct'
                            ? styles.selecteButtonText
                            : styles.buttonText,
                        ]}
                      >
                        {Strings.RUPEE}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.toggleButton,
                        discountType === 'percent' && styles.selectedButton,
                      ]}
                      onPress={() => onChangeDiscountType('percent')}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium18,
                          discountType === 'percent'
                            ? styles.selecteButtonText
                            : styles.buttonText,
                        ]}
                      >
                        {Strings.PERCENT}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <TextInput
                    style={[
                      globalStyles.flex1,
                      globalStyles.ttHovesMedium16,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                    placeholderTextColor={colors['lightTheme'].primaryTextBlack}
                    placeholder="Enter value"
                    keyboardType="numeric"
                    value={discountValue}
                    onChangeText={(text) => {
                      if (discountType === 'percent') {
                        if (Number(text) <= 100) {
                          setDiscountValue(text);
                        }
                      } else {
                        setDiscountValue(text);
                      }
                    }}
                  />
                </View>
              </View>
              <View>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold10,
                    globalStyles.letterSpaceOneAndtwoTenth,
                    globalStyles.lineHeight18,
                    globalStyles.mB10,
                    { color: colors['lightTheme'].primaryTextBlack },
                  ]}
                >
                  {Strings.ESTIMATE}
                </Text>
                <View style={globalStyles.gap4}>
                  {estimate.map((item) => (
                    <>
                      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
                        <Text
                          style={[
                            globalStyles.ttHovesRegular14,
                            {
                              color:
                                item.textColor ||
                                colors['lightTheme'].textSecondary,
                            },
                          ]}
                        >
                          {item.text}
                        </Text>
                        <Text
                          style={[
                            globalStyles.ttHovesMedium14,
                            {
                              color:
                                item.valColor ||
                                colors['lightTheme'].textSecondary,
                            },
                          ]}
                        >
                          {`${item?.sign || ''}${item.value}`}
                        </Text>
                      </View>
                      {item.isDivider && (
                        <Divider style={globalStyles.divider} />
                      )}
                    </>
                  ))}
                </View>
              </View>
            </View>
          </View>
          {!isKeyboardVisible && (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.gap16,
              ]}
            >
              {actions.map((button) => (
                <TouchableOpacity
                  style={[styles.button, { backgroundColor: button.bgColor }]}
                  onPress={button.onPress}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: button.textColor },
                    ]}
                  >
                    {button.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </BottomSheetModalWrapper>
    );
  }
);

interface ItemLevelDiscountSummaryProps {
  data: OrderDataLine;
}

const ItemLevelDiscountSummary: React.FC<ItemLevelDiscountSummaryProps> = ({
  data,
}) => {
  return (
    <View style={[globalStyles.gap16, globalStyles.mT6, globalStyles.mB16]}>
      <View>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            {
              color: colors['lightTheme'].primaryTextBlack,
            },
          ]}
        >
          {startCase(camelCase(data?.title || ''))}
        </Text>
        <Text style={globalStyles.ttHovesMedium12}>
          {Strings.PACK_SIZE} {data?.packSize || '0'}
        </Text>
      </View>
      <View style={[globalStyles.flexRow, globalStyles.gap60]}>
        <View style={globalStyles.gap2}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.PTS}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {getCalculatedAmount(data?.price?.toString() || '0')}
          </Text>
        </View>
        <View style={globalStyles.gap2}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.QUANTITY}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {data?.quantity || '0'}
          </Text>
        </View>
      </View>
      <Divider style={[globalStyles.divider]} />
    </View>
  );
};

const styles = StyleSheet.create({
  toggleButton: {
    padding: 10,
    borderRadius: 4,
  },
  selectedButton: {
    backgroundColor: colors['lightTheme'].black,
    padding: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  selecteButtonText: {
    color: colors['lightTheme'].white,
  },
  buttonText: {
    color: colors['lightTheme'].textSecondary,
  },
  button: {
    ...globalStyles.flex1,
    ...globalStyles.alCentJcCenter,
    ...globalStyles.pV16,
    ...globalStyles.borderRd12,
  },
});
