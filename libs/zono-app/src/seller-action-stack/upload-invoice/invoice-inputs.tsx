import React from 'react';
import { formatToIndianCurrency } from '../../helpers';
import { OrderNumbers, UploadInvoiceInputs } from './interface';
import { InputKeyboardType } from '../../types';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { AnimatedTextInput, Text } from '../../common';
import { DatePickerInput } from 'react-native-paper-dates';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-easy-icon';
import { ValidationRule, valueRequired } from '@zonofi/common';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface InvoiceInputsProps {
  invoiceDetails: UploadInvoiceInputs;
  onUpdateInvoiceDetails: (key: string, value: any) => void;
  isLoading: boolean;
  isDisableOrderSelection: boolean;
  orderList: OrderNumbers[];
}
const numbersArray = Array.from({ length: 5 }, (_, index) => index + 1);

interface InputFields {
  type: string;
  key: string;
  label: string;
  validationRules?: ValidationRule[];
  prefix?: string;
  keyboardType?: InputKeyboardType;
  textInputheight?: number;
  multiline?: boolean;
}

const getMandatoryString = (value: string) => `${value}*`;

export const InvoiceInputs: React.FC<InvoiceInputsProps> = ({
  invoiceDetails,
  onUpdateInvoiceDetails,
  isLoading,
  isDisableOrderSelection,
  orderList,
}) => {
  const onUpdateOrderNumber = (orderId: number) => {
    const foundOrderNumber = orderList.find(
      (order) => order.orderId === orderId
    );
    if (foundOrderNumber) {
      onUpdateInvoiceDetails('orderNumbers', foundOrderNumber);
    }
  };

  const inputs = React.useMemo(() => {
    const items: InputFields[] = [
      {
        type: 'text',
        key: 'invoiceNumber',
        label: getMandatoryString(Strings.INVOICE_NUMBER),
        validationRules: [valueRequired],
      },
      {
        type: 'text',
        key: 'invoiceAmount',
        label: getMandatoryString(Strings.INVOICE_AMOUNT),
        prefix: '₹',
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired],
      },
      {
        type: 'date',
        key: 'invoiceDate',
        label: getMandatoryString(Strings.INVOICE_DATE),
      },
      {
        type: 'date',
        key: 'dueDate',
        label: Strings.DUE_DATE,
      },
      {
        type: 'text',
        key: 'note',
        label: Strings.NOTE,
        textInputheight: 100,
        multiline: true,
      },
      {
        type: 'select',
        key: 'orderNumbers',
        label: '',
      },
    ];
    return items;
  }, [invoiceDetails, isDisableOrderSelection]);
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
            switch (inputProps.type) {
              case 'text':
                return (
                  <AnimatedTextInput
                    {...inputProps}
                    value={
                      invoiceDetails?.[
                        inputProps.key as keyof UploadInvoiceInputs
                      ] as string
                    }
                    onChangeText={(text) => {
                      const changedText =
                        inputProps?.key === 'invoiceAmount'
                          ? formatToIndianCurrency(text)
                          : text;
                      onUpdateInvoiceDetails(inputProps.key, changedText);
                    }}
                    labelText={globalStyles.ttHovesMedium14.fontFamily}
                    bordercolor={colors['lightTheme'].textSecondary}
                    labeltextColor={colors['lightTheme'].textSecondary}
                    textFontStyle={globalStyles.ttHovesMedium16}
                    checkFocus={false}
                  />
                );
              case 'date':
                return (
                  <DatePickerInput
                    locale="en"
                    label={inputProps.label}
                    value={
                      invoiceDetails?.[
                        inputProps.key as keyof UploadInvoiceInputs
                      ] as Date
                    }
                    onChange={(date) => {
                      onUpdateInvoiceDetails(inputProps.key, date);
                    }}
                    inputMode="start"
                    style={[
                      globalStyles.borderWidth1,
                      {
                        backgroundColor: colors['lightTheme'].white,
                        borderColor: colors['lightTheme'].textSecondary,
                      },
                    ]}
                    calendarIcon="calendar-month-outline"
                    underlineColor={colors['lightTheme'].transparent}
                    activeUnderlineColor={colors['lightTheme'].textSecondary}
                    underlineColorAndroid="transparent"
                    // withDateFormatInLabel={false}
                  />
                );
              default:
                return (
                  <View style={globalStyles.gap12}>
                    <View
                      style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium10,
                          { color: colors['lightTheme'].brandiesBlue },
                        ]}
                      >
                        {Strings.OTHER_DETAILS}
                      </Text>
                      <Icon
                        type="antdesign"
                        name="up"
                        size={10}
                        color={colors['lightTheme'].brandiesBlue}
                      />
                    </View>
                    <View
                      style={[
                        globalStyles.borderWidth1,
                        globalStyles.borderRd12,
                        {
                          borderColor: colors['lightTheme'].textSecondary,
                        },
                      ]}
                    >
                      <Picker
                        key={inputProps.key}
                        dropdownIconColor={colors['lightTheme'].black}
                        selectedValue={invoiceDetails.orderNumbers.orderId}
                        enabled={!isDisableOrderSelection}
                        mode="dropdown"
                        onValueChange={(itemValue, itemIndex) => {
                          onUpdateOrderNumber(Number(itemValue));
                        }}
                        style={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: colors['lightTheme'].primaryTextBlack,
                          },
                        ]}
                        itemStyle={[
                          globalStyles.ttHovesMedium16,
                          {
                            color: colors['lightTheme'].primaryTextBlack,
                          },
                        ]}
                        placeholder={Strings.ORDER_NUMBER}
                      >
                        {orderList.map((item) => (
                          <Picker.Item
                            label={item.refOrderNumber}
                            value={item.orderId}
                            style={[
                              globalStyles.ttHovesMedium16,
                              {
                                color: colors['lightTheme'].primaryTextBlack,
                                backgroundColor: colors['lightTheme'].white,
                              },
                            ]}
                          />
                        ))}
                      </Picker>
                    </View>
                  </View>
                );
            }
          })}
    </View>
  );
};
