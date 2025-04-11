import React, { useCallback, useMemo, memo } from 'react';
import { View } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  InputKeyboardType,
  PaymentDataState,
  PaymentDetailValue,
  PaymentDetailsState,
  PaymentFieldKeys,
  PaymentFieldState,
} from '../../types';
import {
  AnimatedDatePicker,
  AnimatedPicker,
  AnimatedTextInput,
  AnimatedTimePicker,
  Text,
} from '../../common';
import {
  defaultPaymentDetails,
  initialPaymentModeData,
  paymentTypeFields,
} from './constants';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';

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
        switch (item.type) {
          case 'dropdown':
            return (
              <AnimatedPicker
                key={index}
                dataList={initialPaymentModeData}
                selectedValue={String(currentValue)}
                onValueChange={(value) => handleValueChange(item.key, value)}
                label={` ${item.label} `}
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
                title={` ${item.label} `}
                dateValue={String(currentValue)}
                date={
                  currentValue && currentValue !== 'N/A'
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
                title={` ${item.label} `}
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
              <AnimatedTextInput
                key={index}
                value={String(currentValue)}
                label={` ${item?.label} `}
                prefix={item?.prefix || undefined}
                onChangeText={(text) => handleValueChange(item.key, text)}
                textInputheight={50}
                containerStyle={[
                  globalStyles.width100,
                  globalStyles.height50,
                  globalStyles.mB24,
                ]}
                bordercolor={colors['lightTheme'].dimGray}
                labeltextColor={colors['lightTheme'].dimGray}
                labelText={globalStyles.ttHovesMedium15.fontFamily}
                prefixTextStyle={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].textPrimary },
                ]}
                textFontStyle={globalStyles.ttHovesMedium16}
                keyboardType={item?.keyboardType || InputKeyboardType.EMAIL}
                autofocus={false}
              />
            );
        }
      },
      [paymentDetails, showDatePicker, showTimePicker]
    );

    const renderPaymentFields = useMemo(() => {
      const nonNarrationFields = defaultPaymentDetails.filter(
        (field) => field.key !== PaymentFieldKeys.NARRATION
      );

      const paymentModeFields = paymentState.selectedPaymentMode
        ? paymentTypeFields[paymentState.selectedPaymentMode] || []
        : [];

      const orderedFields = [
        ...nonNarrationFields,
        ...paymentModeFields,
        ...defaultPaymentDetails.filter(
          (field) => field.key === PaymentFieldKeys.NARRATION
        ),
      ];

      return orderedFields.map((field, index) => (
        <View key={`${field.key}-${index}`}>
          {renderInputField(field, index)}
        </View>
      ));
    }, [paymentState.selectedPaymentMode, renderInputField]);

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
