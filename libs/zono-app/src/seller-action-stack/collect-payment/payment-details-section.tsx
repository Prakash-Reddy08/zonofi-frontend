import React, { useCallback, useMemo, memo } from 'react';
import { View } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  PaymentDataState,
  PaymentDetailValue,
  PaymentDetailsState,
  PaymentFieldKeys,
  PaymentFieldState,
  PaymentModeType,
} from '../../types';
import {
  AnimatedDatePicker,
  AnimatedPicker,
  AnimatedTimePicker,
  Text,
} from '../../common';
import {
  defaultPaymentDetails,
  initialPaymentModeData,
  paymentTypeFields,
} from './constants';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { AnimatedPaymentInput } from './animated-payment-input';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface PaymentDetailsSectionProps {
  isParsingLoader: boolean;
  paymentDetails: PaymentDetailsState;
  paymentState: PaymentDataState;
  showDatePicker: boolean;
  showTimePicker: boolean;
  onDatePress: () => void;
  onTimePress: () => void;
  handleValueChange: (fieldName: string, value: PaymentDetailValue) => void;
  onDismissDateTime: () => void;
  onConfirmDateTime: (params: any, type: string) => void;
}

export const PaymentDetailsSection: React.FC<PaymentDetailsSectionProps> = memo(
  ({
    isParsingLoader,
    paymentDetails,
    paymentState,
    showDatePicker,
    showTimePicker,
    onDatePress,
    onTimePress,
    handleValueChange,
    onDismissDateTime,
    onConfirmDateTime,
  }) => {
    const renderInputField = useCallback(
      (item: PaymentFieldState, index: number) => {
        const currentValue = paymentDetails[item.key] ?? '';
        const label = ` ${item.label}${item?.required ? '*' : ''} `;

        switch (item.type) {
          case 'dropdown':
            return (
              <AnimatedPicker
                key={index}
                dataList={initialPaymentModeData}
                selectedValue={String(currentValue)}
                onValueChange={(value) => handleValueChange(item.key, value)}
                label={label}
                containerStyle={[globalStyles.width100, globalStyles.mB24]}
                labeltextColor={colors['lightTheme'].dimGray}
                borderColor={colors['lightTheme'].dimGray}
                labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
                labelType="label"
                valueType="value"
              />
            );

          case 'date':
            return (
              <AnimatedDatePicker
                key={index}
                title={label}
                dateValue={String(currentValue)}
                date={
                  currentValue
                    ? new Date(
                        String(currentValue).split('/').reverse().join('-')
                      )
                    : new Date()
                }
                onDatePress={onDatePress}
                containerStyle={[globalStyles.width100, globalStyles.mB24]}
                labeltextColor={colors['lightTheme'].dimGray}
                borderColor={colors['lightTheme'].dimGray}
                labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
                visible={showDatePicker}
                onDismissSingle={onDismissDateTime}
                onConfirmSingle={(params) => onConfirmDateTime(params, 'date')}
              />
            );

          case 'time':
            return (
              <AnimatedTimePicker
                key={index}
                timeValue={String(currentValue)}
                onPress={onTimePress}
                title={label}
                containerStyle={[globalStyles.width100, globalStyles.mB24]}
                labeltextColor={colors['lightTheme'].dimGray}
                borderColor={colors['lightTheme'].dimGray}
                labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
                visible={showTimePicker}
                onDismissTime={onDismissDateTime}
                onConfirmTime={(params) => onConfirmDateTime(params, 'time')}
              />
            );

          default:
            return (
              <AnimatedPaymentInput
                key={index}
                label={label}
                value={String(currentValue)}
                prefix={item?.prefix ? i18nService.getCurrencySymbol() : ''}
                onChangeText={(text) => handleValueChange(item.key, text)}
                containerStyle={[globalStyles.width100, globalStyles.mB24]}
                labelTextStyle={globalStyles.ttHovesMedium15.fontFamily}
                keyboardType={item?.keyboardType}
                validateInput={
                  item.key === PaymentFieldKeys.AMOUNT_PAID
                    ? item?.validateInput
                    : undefined
                }
              />
            );
        }
      },
      [paymentDetails, showDatePicker, showTimePicker]
    );

    const renderPaymentFields = useMemo(() => {
      const defaultFields = [...defaultPaymentDetails];
      const selectedMode = paymentState?.selectedPaymentMode ?? '';

      const selectedModeFields = selectedMode
        ? paymentTypeFields[selectedMode as PaymentModeType]
        : [];

      const paymentModeFields = Array.isArray(selectedModeFields)
        ? [...selectedModeFields]
        : [];

      const narrationIndex = paymentModeFields.findIndex(
        (field) => field.key === PaymentFieldKeys.NARRATION
      );
      const narrationField =
        narrationIndex >= 0
          ? paymentModeFields.splice(narrationIndex, 1)[0]
          : null;

      const finalPaymentFields = [
        ...defaultFields,
        ...paymentModeFields,
        ...(narrationField ? [narrationField] : []),
      ];

      return finalPaymentFields.map((field, index) => (
        <View key={`${field.key}-${index}`}>
          {renderInputField(field, index)}
        </View>
      ));
    }, [paymentState?.selectedPaymentMode, renderInputField]);

    return (
      <View style={[globalStyles.mT24]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.PAYMENT_DETAILS}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.mT4,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.PRE_POPULATED_IMAGE_INFO}
        </Text>

        <View
          style={[
            globalStyles.mT16,
            globalStyles.pH16,
            isParsingLoader ? globalStyles.pT14 : globalStyles.pT10,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {isParsingLoader ? (
            Array(5)
              .fill(0)
              .map((_, index) => (
                <ShimmerView
                  key={index}
                  height={ACTUAL_HEIGHT * 0.07}
                  width={ACTUAL_WIDTH * 0.84}
                  visible={false}
                  shimmerStyle={[globalStyles.borderRd8, globalStyles.mB14]}
                />
              ))
          ) : (
            <View>{renderPaymentFields}</View>
          )}
        </View>
      </View>
    );
  }
);
