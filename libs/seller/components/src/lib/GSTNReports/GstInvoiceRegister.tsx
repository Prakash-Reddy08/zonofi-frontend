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

const GstInvoiceRegister = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const columns = [
    {
      id: 'invoiceDate',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: 90 }]}>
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
        let invoiceDate = row.original?.invoiceDate ?? '-';
        return (
          <View style={[styles.rowStyle, { width: 90 }]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {moment(invoiceDate).format('DD/MM/YYYY')}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, { width: 90 }]} />;
      },
    },
    {
      id: 'clientName',
      Header: () => {
        return (
          <View style={[styles.headerRows, { width: 140, paddingLeft: 10 }]}>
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
          <View style={[styles.rowStyle, { width: 140, paddingLeft: 10 }]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {name}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return (
          <View style={[styles.footerStyle, { width: 140, paddingLeft: 10 }]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {' '}
              Total
            </Text>
          </View>
        );
      },
    },
    {
      id: 'igst',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                IGST
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let igst = row.original?.invoiceCharges?.igst ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {igst}
            </Text>
          </View>
        );
      },
      Footer: () => {
        let igst = props?.totalData?.igst ?? 0;
        return (
          <View style={[styles.footerStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {igst}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'cn',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                IGST (CN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let igstcn = row.original?.igstcn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {igstcn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'dn',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                IGST (DN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let igstdn = row.original?.igstdn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {igstdn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'cgst',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                CGST
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cgst = row.original?.invoiceCharges?.cgst ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cgst}
            </Text>
          </View>
        );
      },
      Footer: () => {
        let cgst = props?.totalData?.cgst ?? 0;
        return (
          <View style={[styles.footerStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cgst}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'cgstcN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                CGST (CN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cgstcn = row.original?.cgstcn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cgstcn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'cgstdN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                CGST (DN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cgstdn = row.original?.cgstdn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cgstdn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'sgst',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                SGST
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let sgst = row.original?.invoiceCharges?.sgst ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {sgst}
            </Text>
          </View>
        );
      },
      Footer: () => {
        let sgst = props?.totalData?.sgst ?? 0;
        return (
          <View style={[styles.footerStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {sgst}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'sgstcN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                SGST (CN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let sgstcn = row.original?.sgstcn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {sgstcn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'sgstdN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                SGST (DN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let sgstdn = row.original?.sgstdn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {sgstdn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'cess',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                CESS
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cess = row.original?.invoiceCharges?.cess ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cess}
            </Text>
          </View>
        );
      },
      Footer: () => {
        let cess = props?.totalData?.cess ?? 0;
        return (
          <View style={[styles.footerStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cess}
            </Text>
          </View>
        );
      },
    },
    {
      id: 'cesscN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                CESS (CN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cesscn = row.original?.cesscn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cesscn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'cessDN',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
            <TouchableOpacity>
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.textColor2,
                    textAlign: 'left',
                    paddingLeft: 8,
                  },
                ]}
              >
                CESS (DN)
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: ({ row }) => {
        let cessdn = row.original?.cessdn ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {cessdn}
            </Text>
          </View>
        );
      },
      Footer: () => {
        return <View style={[styles.footerStyle, styles.center]} />;
      },
    },
    {
      id: 'total',
      Header: () => {
        return (
          <View style={[styles.headerRows, styles.center]}>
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
        let invoiceAmount = row.original?.invoiceAmount ?? 0;
        return (
          <View style={[styles.rowStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {invoiceAmount}
            </Text>
          </View>
        );
      },
      Footer: () => {
        let invoiceAmount = props?.totalData?.invoiceAmount ?? 0;
        return (
          <View style={[styles.footerStyle, styles.center]}>
            <Text style={[fonts.regular, fontSize.p1, { color: colors.white }]}>
              {invoiceAmount}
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
    width: (width - 445) / 15,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -6,
    marginTop: 20,
    paddingHorizontal: 6,
  },
  rowStyle: {
    height: 70,
    width: (width - 445) / 15,
    marginRight: -6,
    justifyContent: 'center',
  },
  footerStyle: {
    height: 50,
    width: (width - 435) / 15,
    marginRight: -6,
    borderBottomWidth: 2,
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
  },
  center: {
    alignItems: 'center',
  },
});

export default GstInvoiceRegister;
