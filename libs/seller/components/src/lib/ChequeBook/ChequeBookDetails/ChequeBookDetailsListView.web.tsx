import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import ChequeBookGrid from './ChequeBookGrid.web';

const ChequeBookDetailsListView = (props) => {
  const { chequeItems, isFilterOpen } = props;
  const theme = useTheme() as any;
  const { colors, fonts } = theme;
  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      {chequeItems?.length ? (
        <ChequeBookGrid data={chequeItems} isFilterOpen={isFilterOpen} />
      ) : (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            backgroundColor: 'black',
          }}
        >
          <Text style={[fonts.regular, { color: colors.white }]}>
            There are no cheque book details in the given dates.
          </Text>
        </View>
      )}
    </View>
  );
};

export default ChequeBookDetailsListView;
