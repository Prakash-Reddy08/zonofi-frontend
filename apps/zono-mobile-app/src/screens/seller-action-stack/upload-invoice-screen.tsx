import {
  AnimatedTextInput,
  InputKeyboardType,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  onlyDigits,
  valueRequired
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { DatePickerInput } from 'react-native-paper-dates';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SellerActionStackNavProps } from '../../navigation';

export const UploadInvoiceScreen: React.FC<
  SellerActionStackNavProps<'UploadInvoiceScreen'>
> = ({ navigation }) => {
  const UploadInvoiceFileBtn = () => (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.p16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.6}
        style={[
          globalStyles.alCentJcCenter,
          globalStyles.pH32,
          globalStyles.pV42,
          globalStyles.borderRd12,
          globalStyles.gap12,
          {
            backgroundColor: colors['lightTheme'].cerulean,
          },
        ]}
      >
        <Icon
          name="cloud-upload-outline"
          type="ionicon"
          size={32}
          color={colors['lightTheme'].brandiesBlue}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.UPLOAD_INVOICE}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const InvoiceDetails = () => {
    const initialInvoiceDetails = {
      orderNumber: '',
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: new Date(),
      dueDate: new Date(),
      note: '',
    };
    const [invoiceDetails, setInvoiceDetails] = React.useState(
      initialInvoiceDetails
    );
    return (
      <ScrollView
        contentContainerStyle={{
          gap: 24,
        }}
        style={[
          // globalStyles.flexRow,
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <AnimatedTextInput
          label="Order Number*"
          value={invoiceDetails.orderNumber}
          onChangeText={(text) =>
            setInvoiceDetails({ ...invoiceDetails, orderNumber: text })
          }
          validationRules={[valueRequired]}
        />
        <AnimatedTextInput
          label="Invoice Number*"
          value={invoiceDetails.invoiceNumber}
          onChangeText={(text) => {
            setInvoiceDetails({ ...invoiceDetails, invoiceNumber: text });
          }}
          validationRules={[valueRequired]}
        />
        <AnimatedTextInput
          label="Invoice Amount*"
          prefix='₹'
          value={invoiceDetails.invoiceAmount}
          onChangeText={(text) => {
            setInvoiceDetails({ ...invoiceDetails, invoiceAmount: text });
          }}
          validationRules={[valueRequired, onlyDigits]}
          keyboardType={InputKeyboardType.NUMBER}
        />
        <DatePickerInput
          locale="en"
          label="Invoice Date*"
          value={invoiceDetails?.invoiceDate}
          onChange={(invoiceDate) => {
            setInvoiceDetails({ ...invoiceDetails, invoiceDate });
          }}
          inputMode="start"
          style={[
            globalStyles.borderWidth1,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          withDateFormatInLabel={false}
        />
        <DatePickerInput
          locale="en"
          label="Due date"
          value={invoiceDetails?.dueDate}
          onChange={(dueDate) => {
            setInvoiceDetails({ ...invoiceDetails, dueDate });
          }}
          inputMode="start"
          style={[
            globalStyles.borderWidth1,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
          withDateFormatInLabel={false}
        />
        <AnimatedTextInput label="Note(if any)" multiline={true} />
      </ScrollView>
    );
  };

  const sections = [
    {
      name: Strings.INVOICE_DOCUMENT.toUpperCase(),
      element: <UploadInvoiceFileBtn />,
    },
    {
      name: Strings.INVOICE_DETAILS.toUpperCase(),
      element: <InvoiceDetails />,
    },
  ];

  const bottomInsets = useSafeAreaInsets().bottom;
  return (
    <View
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].background,
          marginBottom: bottomInsets,
        },
      ]}
    >
      <TopHeader
        onGoBack={navigation.canGoBack && navigation.goBack}
        headerText={Strings.UPLOAD_INVOICE}
      />
      <ScrollView style={globalStyles.mH16}>
        {sections.map((item, index) => (
          <React.Fragment key={index}>
            <Text
              style={[
                globalStyles.mT24,
                globalStyles.mB12,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {item.name}
            </Text>
            {item.element}
          </React.Fragment>
        ))}
      </ScrollView>
      <UploadInvoiceButton isDisable={false} onPress={() => {}} />
    </View>
  );
};

interface UploadInvoiceButtonProps {
  isDisable: boolean;
  onPress: () => void;
}
const UploadInvoiceButton: React.FC<UploadInvoiceButtonProps> = ({
  isDisable,
  onPress,
}) => {
  return (
    <TouchableOpacity
      disabled={isDisable}
      onPress={onPress}
      style={[
        globalStyles.pV16,
        globalStyles.mH16,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'][isDisable ? 'grey' : 'black'],
        },
      ]}
    >
      <Text
        style={[
          globalStyles.textAlignCenter,
          globalStyles.ttHovesDemiBold16,
          { color: colors['lightTheme'].white },
        ]}
      >
        {Strings.UPLOAD_INVOICE}
      </Text>
    </TouchableOpacity>
  );
};
