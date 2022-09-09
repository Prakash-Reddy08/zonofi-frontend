import React from 'react';
import { Text, View } from 'react-native';
//Todo
import { MaterialIcons } from '@expo/vector-icons';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';

export default (props) => {
  const theme = useTheme() as any;
  const { fonts } = theme;

  let title;
  switch (props.title) {
    case 'INVOICE_REGISTER':
      title = 'Sales Register';
      break;
    case 'NIL_INVOICE':
      title = 'Nil Rated Invoices';
      break;
    case 'HSN_SUMMARY':
      title = 'HSN Wise Summary';
      break;
    case 'CREDIT_NOTE_REGISTER':
      title = 'Credit / Debit Note Register';
      break;
    case 'GST_INVOICE_REGISTER':
      title = 'GST Invoice Register';
      break;
    case 'GSTR_1':
      title = 'GSTR-1';
      break;
    default:
      title = 'Reports';
  }

  return (
    <View style={styles.wrapper}>
      <MaterialIcons
        name="table-chart"
        size={32}
        color="#fff"
        style={styles.headerIcon}
      />
      <Text style={[styles.headerTitle, fonts.regular]}>{title}</Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    height: 70,
    backgroundColor: '#21222b',
    // flex: 1,
    flexDirection: 'row',
  },
  headerIcon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  headerTitle: {
    color: '#fff',
    alignSelf: 'center',
    marginLeft: 8,
    fontSize: 20,
  },
  headerCancelButton: {
    alignSelf: 'center',
    fontSize: 12,
    color: '#ffffff',
  },
  headerSaveButton: {
    alignSelf: 'center',
    fontSize: 12,
  },
  button: {
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '3rem',
    marginBottom: '3rem',
  },
  linearGradient: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginRight: 40,
  },
  linearGradientCancel: {
    width: '104rem',
    borderRadius: '5rem',
    justifyContent: 'center',
    alignSelf: 'center',
    marginLeft: 'auto',
    marginRight: 12,
  },
});
