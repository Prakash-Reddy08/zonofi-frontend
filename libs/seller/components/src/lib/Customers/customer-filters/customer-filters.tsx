import {Text, View, TouchableOpacity} from 'react-native'
import EStyleSheet from 'react-native-extended-stylesheet';
import React from 'react'
import { useTheme } from 'react-native-paper';
import { Colors } from '../colors';
import { SVGS } from '../../Assets';
import {ListInputItemOptions, StringInputItemOptions} from '@zonofi/seller-store'
import SmartFilter from '../../SmartFilter/SmartFilter'
interface CustomerFiltersProps {
  startRecord: number,
  endRecord: number,
  totalRecords: number,
  onNextPage: any,
  onPreviousPage: any,
  setSelectedFilters?: any,
  appliedFilters?: any,
}

export const CustomerFilters: React.FC<CustomerFiltersProps> = (
  {
    startRecord,
    endRecord,
    totalRecords,
    onNextPage,
    onPreviousPage,
   }) => {
    
  const theme = useTheme() as any;
  const { fontSize } = theme;

  const getPagination = () => {
    return (
      <>
        <Text style={[fontSize.p1, styles.totalRecordText]}>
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
        backgroundColor: Colors.zonoPrimaryDark,
        justifyContent:  'flex-end',
        alignItems: 'center',
        width: '35%',
      }}
  >
    
    <SmartFilter 
      listInputItemOptions={[ListInputItemOptions.customers]}
      stringInputItemOptions={[StringInputItemOptions.customerCode]}
      />
    {getPagination()}
  </View>
  )
}

const styles = EStyleSheet.create({
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
    minWidth: 120,
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
  },
  rightArrowStyle: {
    marginRight: 5,
  },
})