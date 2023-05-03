import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useTheme } from 'react-native-paper';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
// import {ListInputItemOptions} from '@zonofi/seller-store'
import SmartFilter from '../../SmartFilter/SmartFilter';

interface CustomerFiltersProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  onNextPage: any;
  onPreviousPage: any;
  setSelectedFilters?: any;
  appliedFilters?: any;
}

export const CustomerFilters: React.FC<CustomerFiltersProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  onNextPage,
  onPreviousPage,
}) => {
  const theme1 = useTheme() as any;
  const { fontSize } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getPagination = () => {
    return (
      <>
        <Text
          style={[
            // fontSize.p1,
            styles.totalRecordText,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
          {`${startRecord}-${endRecord} of ${totalRecords}`}
        </Text>
        <TouchableOpacity
          disabled={startRecord === 1 ? true : false}
          onPress={() => {
            onPreviousPage();
          }}
          style={styles.leftArrowStyle}
        >
          <img
            src={
              startRecord === 1
                ? SVGS.LeftArrowCircleIcon
                : SVGS.LeftArrowCircleIconActive
            }
            alt="←"
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={endRecord === totalRecords ? true : false}
          onPress={() => {
            onNextPage();
          }}
          style={styles.rightArrowStyle}
        >
          <img
            src={
              endRecord === totalRecords
                ? SVGS.RightArrowCircleIcon
                : SVGS.RightArrowCircleIconActive
            }
            alt="→"
          />
        </TouchableOpacity>
      </>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        // backgroundColor: Colors.zonoPrimaryDark,
        backgroundColor: theme.table.linearGradient.primary,
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '35%',
        borderRadius: 10,
      }}
    >
      {/* <SmartFilter 
      listInputItemOptions={[ListInputItemOptions.customers]}
      /> */}
      {getPagination()}
    </View>
  );
};

const styles = EStyleSheet.create({
  totalRecordText: {
    // color: 'white',
    textAlign: 'right',
    minWidth: 120,
    fontWeight: 'bold',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
  },
  rightArrowStyle: {
    marginRight: 5,
  },
});
