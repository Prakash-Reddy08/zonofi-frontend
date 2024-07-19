import React from 'react';
import { onlyDigits, valueRequired } from '../../helpers';
import { UploadInvoiceInputs } from './interface';
import { InputKeyboardType } from '../../types';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { AnimatedTextInput } from '../../common';
import { DatePickerInput } from 'react-native-paper-dates';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface InvoiceInputsProps {
  invoiceDetails: UploadInvoiceInputs;
  onUpdateInvoiceDetails: (key: string, value: any) => void;
  isLoading: boolean;
  isShowOrderInput: boolean;
}
const numbersArray = Array.from({ length: 5 }, (_, index) => index + 1);

export const InvoiceInputs: React.FC<InvoiceInputsProps> = ({
  invoiceDetails,
  onUpdateInvoiceDetails,
  isLoading,
  isShowOrderInput,
}) => {
  const inputs = React.useMemo(() => {
    let items: any[] = [
      {
        type: 'text',
        key: 'invoiceNumber',
        label: 'Invoice Number*',
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'invoiceAmount',
        label: 'Invoice Amount*',
        prefix: '₹',
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired, onlyDigits],
      },
      {
        type: 'date',
        key: 'invoiceDate',
        label: 'Invoice Date*',
      },
      {
        type: 'date',
        key: 'dueDate',
        label: 'Due Date',
      },
      {
        type: 'text',
        key: 'note',
        label: 'Note(if any)',
        multiline: true,
      },
    ];

    if (isShowOrderInput) {
      items = [
        {
          type: 'text',
          key: 'orderNumber',
          label: 'Order Number',
          editable: false,
        },
        ...items,
      ];
    }
    return items;
  }, [invoiceDetails, isShowOrderInput]);

  return (
    <View
      style={[
        globalStyles.gap24,
        isLoading && globalStyles.gap12,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {isLoading
        ? numbersArray.map((val) => (
            <ShimmerView
              key={val}
              height={ACTUAL_HEIGHT * 0.1}
              width={ACTUAL_WIDTH * 0.8}
              visible={false}
              shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
            />
          ))
        : inputs.map((inputProps) => {
            return inputProps.type === 'text' ? (
              <AnimatedTextInput
                {...inputProps}
                value={invoiceDetails?.[inputProps.key]}
                onChangeText={(text) =>
                  onUpdateInvoiceDetails(inputProps.key, text)
                }
              />
            ) : (
              <DatePickerInput
                locale="en"
                label={inputProps.label}
                value={invoiceDetails?.[inputProps.key]}
                onChange={(date) => {
                  onUpdateInvoiceDetails(inputProps.key, date);
                }}
                inputMode="start"
                style={[
                  globalStyles.borderWidth1,
                  {
                    backgroundColor: colors['lightTheme'].white,
                  },
                ]}
                // withDateFormatInLabel={false}
              />
            );
          })}
    </View>
  );
};
