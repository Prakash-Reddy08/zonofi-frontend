import React from 'react';
import { Text, View, Pressable } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  INVOICE_REGISTER,
  GSTR_1,
  GST_INVOICE_REGISTER,
  NIL_INVOICE,
  HSN_SUMMARY,
  DEBIT_NOTE_REGISTER,
  CREDIT_NOTE_REGISTER,
} from './constants';

export default (props) => {
  const theme = useTheme() as any;
  const { fonts } = theme;
  const { activeTab, setActiveTab } = props;

  const isInvoiceRegisterActive = activeTab === INVOICE_REGISTER;
  const isGstActive = activeTab === GSTR_1;
  const isNilInvoiceActive = activeTab === NIL_INVOICE;
  const isHsnSummaryActive = activeTab === HSN_SUMMARY;
  const isCreditNoteActive = activeTab === CREDIT_NOTE_REGISTER;
  const isDebitNoteActive = activeTab === DEBIT_NOTE_REGISTER;
  const isGstInvoiceActive = activeTab === GST_INVOICE_REGISTER;

  const firmDetailsActiveStyle = isInvoiceRegisterActive
    ? styles.buttonActive
    : {};
  const userProfileActiveStyle = isGstActive ? styles.buttonActive : {};
  const GSTProfileActiveStyle = isGstInvoiceActive ? styles.buttonActive : {};
  const nilInvoiceProfileActiveStyle = isNilInvoiceActive
    ? styles.buttonActive
    : {};
  const isHsnActiveStyle = isHsnSummaryActive ? styles.buttonActive : {};
  const isCreditActiveStyle = isCreditNoteActive ? styles.buttonActive : {};

  const firmDetailsFont = isInvoiceRegisterActive
    ? fonts.semiBold
    : fonts.regular;
  const userProfileFont = isGstActive ? fonts.semiBold : fonts.regular;
  const nilProfileFont = isNilInvoiceActive ? fonts.semiBold : fonts.regular;
  const GSTProfileFont = isGstInvoiceActive ? fonts.semiBold : fonts.regular;
  const hsnProfileFont = isHsnSummaryActive ? fonts.semiBold : fonts.regular;
  const creditProfileFont = isCreditNoteActive ? fonts.semiBold : fonts.regular;

  const firmDetailsFontColor = isInvoiceRegisterActive ? '#fff' : '#9295a5';
  const userProfileFontColor = isGstActive ? '#fff' : '#9295a5';
  const nilProfileFontColor = isNilInvoiceActive ? '#fff' : '#9295a5';
  const GSTProfileFontColor = isGstInvoiceActive ? '#fff' : '#9295a5';
  const hsnProfileFontColor = isHsnSummaryActive ? '#fff' : '#9295a5';
  const creditProfileFontColor = isCreditNoteActive ? '#fff' : '#9295a5';

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[styles.button, firmDetailsActiveStyle]}
        onPress={() => setActiveTab(INVOICE_REGISTER)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={firmDetailsFontColor}
          style={styles.icon}
        />
        <Text
          style={[
            styles.title,
            firmDetailsFont,
            { color: firmDetailsFontColor },
          ]}
        >
          Sales Register
        </Text>
      </Pressable>
      <Pressable
        style={[styles.button, isCreditActiveStyle]}
        onPress={() => setActiveTab(CREDIT_NOTE_REGISTER)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={creditProfileFontColor}
          style={styles.icon}
        />
        <Text
          style={[
            styles.title,
            creditProfileFont,
            { color: creditProfileFontColor },
          ]}
        >
          Credit / Debit Note Register
        </Text>
      </Pressable>
      {/* <Pressable
        style={[styles.button, isDebitActiveStyle]}
        onPress={() => setActiveTab(DEBIT_NOTE_REGISTER)}>
        <Text style={styles.title}>Debit Note Register</Text>
      </Pressable> */}
      <Pressable
        style={[styles.button, isHsnActiveStyle]}
        onPress={() => setActiveTab(HSN_SUMMARY)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={hsnProfileFontColor}
          style={styles.icon}
        />
        <Text
          style={[styles.title, hsnProfileFont, { color: hsnProfileFontColor }]}
        >
          HSN Wise Summary
        </Text>
      </Pressable>
      <Pressable
        style={[styles.button, nilInvoiceProfileActiveStyle]}
        onPress={() => setActiveTab(NIL_INVOICE)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={nilProfileFontColor}
          style={styles.icon}
        />
        <Text
          style={[styles.title, nilProfileFont, { color: nilProfileFontColor }]}
        >
          Nil Rated Invoices
        </Text>
      </Pressable>
      <Pressable
        style={[styles.button, userProfileActiveStyle]}
        onPress={() => setActiveTab(GSTR_1)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={userProfileFontColor}
          style={styles.icon}
        />
        <Text
          style={[
            styles.title,
            userProfileFont,
            { color: userProfileFontColor },
          ]}
        >
          GSTR-1
        </Text>
      </Pressable>
      <Pressable
        style={[styles.button, GSTProfileActiveStyle]}
        onPress={() => setActiveTab(GST_INVOICE_REGISTER)}
      >
        <Icon
          type="foundation"
          name="page"
          size={12}
          color={GSTProfileFontColor}
          style={styles.icon}
        />
        <Text
          style={[styles.title, GSTProfileFont, { color: GSTProfileFontColor }]}
        >
          GST Invoice Register
        </Text>
      </Pressable>
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    width: 206,
    height: '100%',
    backgroundColor: '#21222b',
    borderTopWidth: 1,
    borderTopColor: '#34353e',
  },
  icon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  button: {
    marginTop: 15,
    height: 29,
    flexDirection: 'row',
  },
  buttonActive: {
    backgroundColor: '#1a1b23',
    borderRightWidth: 3,
    borderRightColor: '#00c17f',
  },
  title: {
    color: '#fff',
    alignSelf: 'center',
    marginLeft: 8,
    fontSize: 12,
  },
});
