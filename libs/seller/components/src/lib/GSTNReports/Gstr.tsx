import React from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  INVOICE_REGISTER,
  GSTR_1,
  GST_INVOICE_REGISTER,
  NIL_INVOICE,
  HSN_SUMMARY,
  DEBIT_NOTE_REGISTER,
  CREDIT_NOTE_REGISTER,
} from './constants';
import LinearGradient from 'react-native-linear-gradient';
import B2bInvoices from './b2bInvoices';
import B2cInvoices from './b2cInvoices';
import CreditTable from './CreditTable';
import DebitTable from './DebitTable';
import ExportInvoices from './exportInvoices';
import HSNTable from './hsnTable';
import NilTable from './nilTable';

const Gstr = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      style={{ marginTop: 20 }}
    >
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          4A,4B,4C,6B,6C - B2B Invoices
        </Text>
        <B2bInvoices data={[]} />
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          5A,5B - B2C(Large)Invoices
        </Text>
        <B2cInvoices data={[]} />
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          Credit/Debit Notes (Registered){' '}
        </Text>
        <CreditTable data={[]} />
        <LinearGradient
          colors={['#00aa70', '#49cca0']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.buttonStyle]}
            onPress={() => props.setActiveTab(CREDIT_NOTE_REGISTER)}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              View details
            </Text>
          </Button>
        </LinearGradient>
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          Credit/Debit Notes (Unregistered){' '}
        </Text>
        <DebitTable data={[]} />
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          6A - Export Invoices
        </Text>
        <ExportInvoices data={[]} />
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          Nil rated, exempted and non GST outward supplies{' '}
        </Text>
        <NilTable data={[]} />
        <LinearGradient
          colors={['#00aa70', '#49cca0']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.buttonStyle]}
            onPress={() => props.setActiveTab(NIL_INVOICE)}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              View details
            </Text>
          </Button>
        </LinearGradient>
      </View>
      <View style={{ marginTop: 30, height: 150 }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: colors.white, marginBottom: -15 },
          ]}
        >
          HSN-wise summary of outward supplies{' '}
        </Text>
        <HSNTable data={[]} />
        <LinearGradient
          colors={['#00aa70', '#49cca0']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.buttonStyle]}
            onPress={() => props.setActiveTab(HSN_SUMMARY)}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              View details
            </Text>
          </Button>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

const styles = EStyleSheet.create({
  linearGradient: {
    borderRadius: '6rem',
    alignSelf: 'flex-end',
    height: 35,
    marginTop: 50,
    marginBottom: 20,
    // alignSelf: 'center',
  },
  buttonStyle: {
    height: 34,
    borderRadius: '6rem',
    width: 120,
  },
});

export default Gstr;
