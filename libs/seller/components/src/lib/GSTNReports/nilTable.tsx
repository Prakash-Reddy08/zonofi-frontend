import React from 'react';
import { Text, View, TouchableOpacity, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import ReactTable from './ReactTable';

const width = Dimensions.get('window').width;

const NilTable = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const columns = [
    {
      id: 'records',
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
                Total Nil amount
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
      id: 'exempted',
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
                Total Exempted Amount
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
      id: 'gstAmount',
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
                Total Non-GST Amount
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
    width: (width - 345) / 4,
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

export default NilTable;
