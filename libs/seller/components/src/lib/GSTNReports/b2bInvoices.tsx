import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import ReactTable from './ReactTable';

const width = Dimensions.get('window').width;

const B2bInvoices = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const columns = [
    {
      id: 'records',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                No. of Records
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'toatl',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total Invoice Value
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'tax',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total Taxable Value
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'integratedTax',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total Integrated Tax
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'centralTax',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total Central Tax
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'utTax',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total State/UT Tax
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
    {
      id: 'cess',
      Header: () => {
        return (
          <View style={[styles.headerRows]}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.textColor2, textAlign: 'left' },
                ]}
              >
                Total Cess
              </Text>
            </TouchableOpacity>
          </View>
        );
      },
      Cell: () => {
        return <View />;
      },
    },
  ];

  return <ReactTable columns={columns} data={props.data} />;
};

const styles = EStyleSheet.create({
  headerRows: {
    height: 50,
    width: (width - 345) / 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderColor: '#292933',
    borderTopWidth: 2,
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -4,
    marginTop: 20,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default B2bInvoices;
