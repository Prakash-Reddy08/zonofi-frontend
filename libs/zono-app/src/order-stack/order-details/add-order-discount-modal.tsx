import React, { Ref, useCallback, useEffect, useMemo, Fragment } from 'react';
import {
  Keyboard,
  KeyboardEventListener,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  amountValidate,
  getCalculatedAmount,
  getFormattedAmount,
} from '@zonofi/common';
import { camelCase, isEmpty, isUndefined, startCase } from 'lodash';
import {
  BottomSheetModalWrapper,
  Divider,
  Text,
  TextInput,
} from '../../common';
import { OrderLedgerDetails } from '../../order-stack';
import { colors, globalStyles } from '../../styles';
import {
  DiscountType,
  InputKeyboardType,
  OrderDiscountLevel,
} from '../../types';
import {
  ComOrderData,
  ComOrderDataLine,
  OrderDiscount,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

interface AddOrderDiscountModalProps {
  // itemLevel || orderLevel
  orderDiscountType: OrderDiscountLevel;
  data: ComOrderDataLine;
  orderSummary?: ComOrderData;
  onApply: (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => void;
  orderLevelDiscount?: OrderDiscount;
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
      orderLevelDiscount,
    }: AddOrderDiscountModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const [discountType, setDiscountType] = React.useState<DiscountType>(
      DiscountType.PERCENT
    );
    const [discountValue, setDiscountValue] = React.useState('');
    const [isKeyboardVisible, setKeyboardVisible] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleClosePress = useCallback(() => {
      ref?.current?.close();
      setDiscountType(DiscountType.PERCENT);

      if (
        !isUndefined(orderLevelDiscount) &&
        !isEmpty(orderLevelDiscount?.discount) &&
        orderDiscountType === OrderDiscountLevel.ORDER
      ) {
        setDiscountValue(String(orderLevelDiscount?.discount));
      } else {
        setDiscountValue('');
      }
    }, [orderLevelDiscount, orderDiscountType]);

    useEffect(() => {
      if (
        !isUndefined(orderLevelDiscount) &&
        !isEmpty(orderLevelDiscount?.discount) &&
        orderDiscountType === OrderDiscountLevel.ORDER
      ) {
        const existingDiscountType =
          orderLevelDiscount.discountType as DiscountType;
        setDiscountType(existingDiscountType);

        const displayValue =
          existingDiscountType === 'direct'
            ? i18nService.convertToMajorCurrency(orderLevelDiscount.discount)
            : orderLevelDiscount.discount;

        setDiscountValue(String(displayValue));
      } else {
        setDiscountValue('');
      }
    }, [orderLevelDiscount, orderDiscountType]);

    const itemTotalPrice = useMemo(() => {
      return (data?.price || 0) * (data?.newQty || 0);
    }, [data]);

    const orderTotalPrice = useMemo(() => {
      return Number(orderSummary?.total || 0);
    }, [orderSummary]);

    const maxDiscountValue = React.useMemo(() => {
      return orderDiscountType === OrderDiscountLevel.ITEM
        ? itemTotalPrice
        : orderTotalPrice;
    }, [data, itemTotalPrice, orderTotalPrice]);

    const discountAmountInMinor = useMemo(() => {
      if (!discountValue || isNaN(Number(discountValue))) return 0;

      const basePrice =
        orderDiscountType === OrderDiscountLevel.ITEM
          ? data?.price
          : orderTotalPrice;

      if (discountType === 'percent') {
        return Math.round((basePrice * Number(discountValue)) / 100);
      } else {
        const directDiscount =
          orderDiscountType === OrderDiscountLevel.ITEM
            ? Number(discountValue) / data?.newQty
            : Number(discountValue);
        return i18nService.convertToMinorCurrency(directDiscount);
      }
    }, [
      discountValue,
      discountType,
      orderDiscountType,
      data?.price,
      orderTotalPrice,
      data?.newQty,
    ]);

    const discountPerQnty = React.useMemo(() => {
      if (
        orderDiscountType !== OrderDiscountLevel.ITEM ||
        !data?.newQty ||
        data.newQty === 0
      )
        return 0;
      return discountAmountInMinor;
    }, [discountAmountInMinor, orderDiscountType, data?.newQty]);

    const snapPoints = useMemo(
      () => (isKeyboardVisible ? ['100%'] : ['75%']),
      [isKeyboardVisible, orderDiscountType]
    );

    const newPrice = useMemo(() => {
      const basePrice =
        orderDiscountType === 'item' ? data?.price || 0 : orderTotalPrice;

      if (orderDiscountType === 'item') {
        return Math.max(0, basePrice - discountPerQnty);
      } else {
        return Math.max(0, basePrice - discountAmountInMinor);
      }
    }, [
      orderDiscountType,
      data?.price,
      orderTotalPrice,
      discountPerQnty,
      discountAmountInMinor,
    ]);

    const handleApply = () => {
      const orderline =
        orderDiscountType === OrderDiscountLevel.ITEM
          ? data
          : orderSummary?.lines?.[0] || data;

      if (orderline) {
        const finalDiscount =
          discountType === 'percent'
            ? Number(discountValue)
            : i18nService.convertToMinorCurrency(Number(discountValue));

        onApply(
          orderline as ComOrderDataLine,
          discountType,
          finalDiscount,
          orderDiscountType
        );

        handleClosePress();
      }
    };

    const onChangeDiscountType = (discountType: DiscountType) => {
      setDiscountValue('');
      setDiscountType(discountType);
    };

    const actions = useMemo(
      () => [
        {
          text: Strings.CANCEL,
          onPress: handleClosePress,
          textColor: colors['lightTheme'].primaryTextBlack,
          bgColor: colors['lightTheme'].grayishblue,
        },
        {
          text: Strings.APPLY,
          onPress: handleApply,
          textColor:
            Boolean(error) || isEmpty(discountValue)
              ? colors['lightTheme'].primaryTextBlack
              : colors['lightTheme'].white,
          bgColor:
            Boolean(error) || isEmpty(discountValue)
              ? colors['lightTheme'].grayishblue
              : colors['lightTheme'].black,
          disabled: Boolean(error) || isEmpty(discountValue) ? true : false,
        },
      ],
      [handleClosePress, handleApply, discountValue]
    );

    const estimate = useMemo(() => {
      const basePrice =
        orderDiscountType === OrderDiscountLevel.ITEM
          ? data?.price || 0
          : orderTotalPrice;

      return [
        {
          text: Strings.OLD_PRICE,
          value: getFormattedAmount(basePrice),
        },
        {
          text: `${
            discountType === 'percent'
              ? `%`
              : `${i18nService.getCurrencySymbol()}`
          } Discount`,
          value: discountValue
            ? `${getFormattedAmount(discountAmountInMinor)}`
            : `${i18nService.getCurrencySymbol()} 0.00`,
          valColor: colors['lightTheme'].limeGreen,
          textColor: colors['lightTheme'].limeGreen,
          sign: '- ',
          isDivider: true,
        },
        {
          text: Strings.NEW_PRICE,
          value: getFormattedAmount(newPrice),
          sign: '= ',
        },
        {
          text: Strings.QUANTITY,
          value: data?.newQty || '0',
          sign: 'x ',
          isDivider: true,
          level: 'item',
        },
        {
          text: Strings.INLINE_PRICE,
          value: getFormattedAmount(newPrice * (data?.newQty || 0)),
          sign: '= ',
          color: colors['lightTheme'].primaryTextBlack,
          level: 'item',
        },
      ];
    }, [
      orderDiscountType,
      data,
      orderTotalPrice,
      discountType,
      discountValue,
      discountAmountInMinor,
      newPrice,
    ]);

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
              .map((item, idx) => (
                <Fragment key={idx}>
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
                </Fragment>
              ))}
          </View>
        </View>
      );
    };

    React.useEffect(() => {
      if (amountValidate(discountValue).error) {
        setError(amountValidate(discountValue).error as string);
      } else if (discountType === DiscountType.PERCENT) {
        if (Number(discountValue) > 100) {
          setError(Strings.PERCENT_DISCOUNT_MAX);
        } else {
          setError('');
        }
      } else {
        console.log('discountValue-==-=-=-<>>>', discountValue);
        console.log('maxDiscountValue-==-=-=-<>>>', maxDiscountValue);

        if (Number(discountValue) > maxDiscountValue) {
          setError(
            Strings.DISCOUNT_VALUE_MAX.replace(
              'X',
              maxDiscountValue?.toString()
            )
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
        onDismiss={handleClosePress}
        handleIndicatorStyle={[globalStyles.bottomSheetIndicator]}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.pH12,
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
                  totalOrderValue: Number(orderSummary?.total),
                  schemeSavings: Number(orderSummary?.discount),
                  grossOrderValue:
                    Number(orderSummary?.total) -
                    Number(orderSummary?.discount),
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
                          {i18nService.getCurrencySymbol()}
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
                      placeholder={Strings.ENTER_VALUE}
                      keyboardType={InputKeyboardType.NUMBER}
                      value={discountValue}
                      onChangeText={(text) => {
                        setDiscountValue(text);
                      }}
                      validateInput={amountValidate}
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
