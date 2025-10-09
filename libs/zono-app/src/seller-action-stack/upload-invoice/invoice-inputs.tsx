import React from 'react';
import { View } from 'react-native';
import { OrderNumbers, UploadInvoiceInputs } from './interface';
import { InputKeyboardType } from '../../types';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../../locales';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import {
  AnimatedDatePicker,
  AnimatedPicker,
  AnimatedTextInput,
  Text,
} from '../../common';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { amountValidate, ValidationRule, valueRequired } from '@zonofi/common';
import { i18nService } from '@zonofi/i18n';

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
  validateInput?: ValidationRule;
}

const getMandatoryString = (value: string) => `${value}*`;

export const InvoiceInputs: React.FC<InvoiceInputsProps> = ({
  invoiceDetails,
  onUpdateInvoiceDetails,
  isLoading,
  isDisableOrderSelection,
  orderList,
}) => {
  const [pickerState, setPickerState] = React.useState({
    showDatePicker: false,
    selectedDateKey: '',
  });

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
        prefix: i18nService.getCurrencySymbol(),
        keyboardType: InputKeyboardType.NUMBER,
        validationRules: [valueRequired],
        validateInput: amountValidate,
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

  const onDatePress = (key: string) => {
    setPickerState({
      showDatePicker: true,
      selectedDateKey: key,
    });
  };

  const onDismissDate = () => {
    setPickerState({
      showDatePicker: false,
      selectedDateKey: '',
    });
  };

  const onConfirmDate = (params: any) => {
    const { selectedDateKey } = pickerState;
    onDismissDate();
    const formattedDate = new Date(params.date).toISOString();
    const finalDate = moment(formattedDate).format('DD/MM/YYYY');
    onUpdateInvoiceDetails(selectedDateKey, finalDate);
  };

  return (
    <View
      key="invoice-inputs"
      style={[
        globalStyles.gap24,
        isLoading && globalStyles.gap12,
        globalStyles.p16,
        globalStyles.borderRd12,
        globalStyles.mB20,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {isLoading
        ? numbersArray.map((val) => (
            <ShimmerView
              key={val}
              height={ACTUAL_HEIGHT * 0.06}
              width={ACTUAL_WIDTH * 0.84}
              visible={false}
              shimmerStyle={[globalStyles.borderRd6]}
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
                    key={inputProps?.key}
                    onChangeText={(text) => {
                      const changedText = text;
                      onUpdateInvoiceDetails(inputProps.key, changedText);
                    }}
                    labelText={globalStyles.ttHovesMedium14.fontFamily}
                    bordercolor={colors['lightTheme'].textSecondary}
                    labeltextColor={colors['lightTheme'].textSecondary}
                    textFontStyle={globalStyles.ttHovesMedium16}
                    checkFocus={false}
                    validateInput={
                      inputProps.key === 'invoiceAmount'
                        ? inputProps.validateInput
                        : undefined
                    }
                  />
                );
              case 'date': {
                const currentValue = invoiceDetails?.[inputProps.key];
                const displayValue = currentValue
                  ? moment(currentValue).isValid()
                    ? moment(currentValue).format('DD/MM/YYYY')
                    : currentValue
                  : '';

                return (
                  <AnimatedDatePicker
                    key={inputProps.key}
                    title={inputProps.label}
                    dateValue={displayValue}
                    date={
                      displayValue
                        ? moment(displayValue, 'DD/MM/YYYY').toDate()
                        : new Date()
                    }
                    onDatePress={() => onDatePress(inputProps.key)}
                    containerStyle={[globalStyles.width100]}
                    labeltextColor={colors['lightTheme'].dimGray}
                    borderColor={colors['lightTheme'].dimGray}
                    labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
                    visible={
                      pickerState.showDatePicker &&
                      pickerState.selectedDateKey === inputProps.key
                    }
                    onDismissSingle={onDismissDate}
                    onConfirmSingle={(params) => onConfirmDate(params)}
                  />
                );
              }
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
                    <AnimatedPicker
                      key={inputProps.key}
                      dataList={orderList}
                      selectedValue={invoiceDetails.orderNumbers.orderId}
                      onValueChange={(itemValue) => {
                        onUpdateOrderNumber(Number(itemValue));
                      }}
                      label={` ${Strings.OTHER_DETAILS} `}
                      containerStyle={globalStyles.width100}
                      labeltextColor={colors['lightTheme'].textSecondary}
                      borderColor={colors['lightTheme'].textSecondary}
                      labelTextStyle={globalStyles.ttHovesMedium16.fontFamily}
                      labelType="refOrderNumber"
                      valueType="orderId"
                    />
                  </View>
                );
            }
          })}
    </View>
  );
};
