import React from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import moment from 'moment';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import ReactTable from './ReactTable';

const width = Dimensions.get('window').width;

const InvoiceRegister = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const columns = [
    {
      id: 'clientName',
      Header: () => {
        return (
          <View
            style={[
              styles.headerRows,
              { width: 180, alignItems: 'flex-start' },
            ]}
          >
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Client Name
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let name = row.original?.customerName ?? '';
        return (
          <View
            style={[styles.rowStyle, { width: 180, alignItems: 'flex-start' }]}
          >
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {name}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'invoiceNumber',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: 120 }]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Invoice Number
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let invoiceNo = row.original?.docNumber ?? '';
        return (
          <View style={[styles.rowStyle, { width: 120 }]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {invoiceNo}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'type',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Type
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let type = row.original?.supTyp ?? '';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {type}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'invoiceDate',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Invoice Date
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let date = row.original?.invoiceDate ?? '';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {moment(date).format('DD/MM/YYYY')}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'baseTotal',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Base Total
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let total = row.original?.invoiceCharges?.baseTotal ?? '';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {total}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'gst',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                GST
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let total = row.original?.invoiceCharges?.GST ?? '';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {total}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'total',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let total = row.original?.invoiceAmount ?? '';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {total}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'status',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Status
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let status = row.original?.status ?? '';
        let statusText =
          status === 'U'
            ? 'Success'
            : status === 'F'
              ? 'Failed'
              : status === 'C'
                ? 'Cancelled'
                : 'Pending';
        return (
          <View style={[styles.rowStyle]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {statusText}
            </Text>
          </View>
        );
      },
    },
  ];

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ReactTable columns={columns} data={props.data} />
    </ScrollView>
  );
};

const styles = EStyleSheet.create({
  headerRows: {
    height: 50,
    width: (width - 400) / 8,
    justifyContent: 'center',
    borderBottomWidth: 2,
    alignItems: 'center',
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -6,
    marginTop: 20,
  },
  rowStyle: {
    height: 70,
    width: (width - 400) / 8,
    marginRight: -6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InvoiceRegister;
