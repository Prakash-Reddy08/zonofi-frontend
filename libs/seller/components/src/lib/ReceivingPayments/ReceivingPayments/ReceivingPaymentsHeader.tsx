import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { InvoiceFilter } from '../../InvoiceFilter';
import Popup from 'reactjs-popup';

interface ReceivingPaymentsHeaderProps {}

const ReceivingPaymentsHeader: React.FC<
  ReceivingPaymentsHeaderProps
> = ({}) => {
  return (
    <View style={styles.mainView}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          height: '100%',
          width: '100%',
          marginRight: '3%',
        }}
      >
        <View
          style={{
            padding: 10,
          }}
        >
          <InvoiceFilter
            setSelectedFilters={() => {}}
            workspaceID={''}
            //appliedFilters={}
            includePayments={true}
          />
        </View>
        <Popup
          trigger={
            <View
              style={{
                height: '56%',
                width: false ? '38%' : '25%',
                marginRight: '1%',
              }}
            >
              {/* {false ? (
                <DateRangePicker
                  placeholder={dateRange}
                  selectedId={PaymentsDateFilterOption.Date_Range}
                />
              ) : (
                <DateRangePicker
                  placeholder={selectedId}
                  selectedId={selectedId}
                />
              )} */}
            </View>
          }
        >
          {/* <DateFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
            selectedId={selectedId}
          /> */}
        </Popup>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: {
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '55%',
  },
});

export default ReceivingPaymentsHeader;
