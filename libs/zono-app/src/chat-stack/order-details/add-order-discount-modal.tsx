import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { getCalculatedAmount } from '@zonofi/common';
import { camelCase, isEmpty, startCase } from 'lodash';
import React, { Ref, useCallback, useMemo } from 'react';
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
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';
import { DiscountType, OrderDiscountLevel } from '../../types';
import { ComOrderData, ComOrderDataLine } from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
interface AddOrderDiscountModalProps {
  // itemLevel || orderLevel
  orderDiscountType: OrderDiscountLevel;
  data: ComOrderDataLine;
  orderSummary: ComOrderData;
  onApply: (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => void;
}

export interface AddOrderDiscountModalHandle {
  present: () => void;
  close: () => void;
}
const formatNumberWithCommas = (number: number): string => {
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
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
    const [discountType, setDiscountType] = React.useState<DiscountType>(
      DiscountType.PERCENT
    );
    const [discountValue, setDiscountValue] = React.useState('');
    const [isKeyboardVisible, setKeyboardVisible] = React.useState(false);
    const [error, setError] = React.useState('');
    const insets = useSafeAreaInsets();
    const handleClosePress = useCallback(() => {
      ref.current?.close();
      setDiscountValue('');
      setDiscountType(DiscountType.PERCENT);
    }, []);

    const maxDiscountValue = React.useMemo(() => {
      return orderDiscountType === OrderDiscountLevel.ITEM
        ? data?.price * data?.newQty
        : Number(orderSummary?.total) + Number(orderSummary?.discount);
    }, [data, orderSummary, orderDiscountType]);

    const discountPerQnty = React.useMemo(
      () => Number(discountValue) / (data?.newQty || 1),
      [discountValue, data?.newQty]
    );
    const snapPoints = useMemo(
      () => (isKeyboardVisible ? ['100%'] : ['75%']),
      [isKeyboardVisible, orderDiscountType]
    );

    const onChangeDiscountType = (discountType: DiscountType) => {
      setDiscountValue('');
      setDiscountType(discountType);
    };

    const handleApply = () => {
      const orderline =
        orderDiscountType === OrderDiscountLevel.ITEM
          ? data
          : orderSummary.lines.find((line) => line.productVariantId);

      onApply(
        orderline,
        discountType,
        Number(discountValue),
        orderDiscountType
      );

      handleClosePress();
    };

    const newPrice = React.useMemo(() => {
      const price =
        orderDiscountType === OrderDiscountLevel.ITEM
          ? data?.price
          : Number(orderSummary?.total || 0) +
            Number(orderSummary?.discount || 0);

      if (!price) {
        return 0;
      }
      if (discountType === 'percent') {
        return price - price * Number(discountValue) * 0.01;
      }

      if (orderDiscountType === OrderDiscountLevel.ITEM) {
        return price - discountPerQnty;
      }
      return price - Number(discountValue);
    }, [data, discountValue, discountType, orderSummary, orderDiscountType]);

    const actions = [
      {
        textColor: colors['lightTheme'].primaryTextBlack,
        bgColor: colors['lightTheme'].grayishblue,
        text: Strings.CANCEL,
        onPress: handleClosePress,
      },
      {
        textColor:
          Boolean(error) || isEmpty(discountValue)
            ? colors['lightTheme'].primaryTextBlack
            : colors['lightTheme'].white,
        bgColor:
          Boolean(error) || isEmpty(discountValue)
            ? colors['lightTheme'].grayishblue
            : colors['lightTheme'].black,
        text: Strings.APPLY,
        onPress: handleApply,
        disabled: Boolean(error) || isEmpty(discountValue) ? true : false,
      },
    ];

    const estimate = [
      {
        text: Strings.OLD_PRICE,
        value: `₹${
          orderDiscountType === OrderDiscountLevel.ITEM
            ? data?.price
            : Number(orderSummary?.total || 0) +
              Number(orderSummary?.discount || 0)
        }`,
      },
      {
        text: `${
          discountType === 'percent' ? `${discountValue}%` : `₹${discountValue}`
        } Discount`,
        value: `${
          discountType === 'percent' && discountValue
            ? `₹${
                ((orderDiscountType === OrderDiscountLevel.ITEM
                  ? Number(data?.price)
                  : Number(orderSummary?.total || 0) +
                    Number(orderSummary?.discount || 0)) *
                  Number(discountValue)) /
                100
              }`
            : orderDiscountType === OrderDiscountLevel.ITEM
            ? `₹${discountPerQnty.toFixed(2)}`
            : `₹${discountValue}`
        }`,
        valColor: colors['lightTheme'].limeGreen,
        textColor: colors['lightTheme'].limeGreen,
        sign: '- ',
        isDivider: true,
      },
      {
        text: Strings.NEW_PRICE,
        value: `₹${newPrice}`,
        sign: '= ',
      },
      {
        text: Strings.QUANTITY,
        value: data?.quantity || '0',
        sign: 'x ',
        isDivider: true,
        level: 'item',
      },
      {
        text: Strings.INLINE_PRICE,
        value: `₹${formatNumberWithCommas(
          Number(((data?.newQty || 0) * newPrice).toFixed(2))
        )}`,
        sign: '= ',
        color: colors['lightTheme'].primaryTextBlack,
        level: 'item',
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

    const orderEstimate = () => {
      return (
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
            {estimate
              .filter((_) =>
                orderDiscountType === OrderDiscountLevel.ORDER
                  ? _.level !== 'item'
                  : true
              )
              .map((item) => (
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
                            item.valColor || colors['lightTheme'].textSecondary,
                        },
                      ]}
                    >
                      {`${item?.sign || ''}${item.value}`}
                    </Text>
                  </View>
                  {item.isDivider && <Divider style={globalStyles.divider} />}
                </>
              ))}
          </View>
        </View>
      );
    };

    React.useEffect(() => {
      if (discountType === DiscountType.PERCENT) {
        if (Number(discountValue) > 100) {
          setError('percent discount should not be greater than 100');
        } else {
          setError('');
        }
      } else {
        if (Number(discountValue) > maxDiscountValue) {
          setError(
            `discount value could not be greater than ${maxDiscountValue}`
          );
        } else {
          setError('');
        }
      }
    }, [discountValue, discountType, orderDiscountType]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        hasBlur={true}
        snapPoints={snapPoints}
        topInset={insets.top}
        onDismiss={handleClosePress}
        handleIndicatorStyle={[
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH16,
            globalStyles.gap16,
            globalStyles.mB16,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold18,
              globalStyles.mT8,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {orderDiscountType === OrderDiscountLevel.ITEM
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
            {orderDiscountType === OrderDiscountLevel.ITEM ? (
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
                  {discountType === DiscountType.PERCENT
                    ? Strings.DISCOUNT_INFO_LABEL_PERCENT
                    : Strings.DISCOUNT_INFO_LABEL_VALUE}
                </Text>
                <View>
                  <View
                    style={[
                      globalStyles.flexRow,
                      globalStyles.alignItemsCenter,
                      globalStyles.borderWidth1,
                      globalStyles.borderRd8,
                      {
                        borderColor: Boolean(error)
                          ? colors['lightTheme'].danger
                          : colors['lightTheme'].textSecondary,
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
                          discountType === DiscountType.DIRECT &&
                            styles.selectedButton,
                        ]}
                        onPress={() =>
                          onChangeDiscountType(DiscountType.DIRECT)
                        }
                      >
                        <Text
                          style={[
                            globalStyles.ttHovesMedium18,
                            discountType === DiscountType.DIRECT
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
                          discountType === DiscountType.PERCENT &&
                            styles.selectedButton,
                        ]}
                        onPress={() =>
                          onChangeDiscountType(DiscountType.PERCENT)
                        }
                      >
                        <Text
                          style={[
                            globalStyles.ttHovesMedium18,
                            discountType === DiscountType.PERCENT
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
                      placeholderTextColor={
                        colors['lightTheme'].primaryTextBlack
                      }
                      placeholder="Enter value"
                      keyboardType="numeric"
                      value={discountValue}
                      onChangeText={(text) => {
                        setDiscountValue(text);
                        // if (discountType === 'percent') {
                        //   if (Number(text) <= 100) {
                        //     setDiscountValue(text);
                        //   }
                        // } else {
                        //   if (
                        //     orderDiscountType === OrderDiscountLevel.ITEM &&
                        //     Number(text) < data.price * data.newQty
                        //   ) {
                        //     setDiscountValue(text);
                        //   }
                        //   if (
                        //     orderDiscountType === OrderDiscountLevel.ORDER &&
                        //     Number(text) <
                        //       Number(orderSummary.discount) +
                        //         Number(orderSummary.total)
                        //   )
                        //     setDiscountValue(text);
                        // }
                      }}
                    />
                  </View>
                  {Boolean(error) && (
                    <Text style={[{ color: colors['lightTheme'].danger }]}>
                      {error}
                    </Text>
                  )}
                </View>
              </View>
              {orderEstimate()}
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
                  disabled={button.disabled}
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
  data: ComOrderDataLine;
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
