import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import { InvoiceFilter } from '../../InvoiceFilter';
import Popup from 'reactjs-popup';
import DateFilterPickerModal from '../../Payments/PaymentTransactionsList/DateFilter/DateFilterPickerModal';
import { PaymentsDateFilterOption } from '../../Payments/types/enums';
import { DateRangePicker } from '../../Invoices';

interface ReceivingPaymentsHeaderProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  dateRange: string;
  workspaceId: string;
  setSelectedFilters: any;
  appliedFilters: any;
}

const ReceivingPaymentsHeader: React.FC<ReceivingPaymentsHeaderProps> = ({
  getDateSelectedId,
  selectedId,
  dateRange,
  workspaceId,
  setSelectedFilters,
  appliedFilters,
}) => {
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
            setSelectedFilters={setSelectedFilters}
            workspaceID={workspaceId}
            appliedFilters={appliedFilters}
            screenForFilters={'receivedPayments'}
            isReceivePayments={true}
          />
        </View>
        <Popup
          trigger={
            <View
              style={{
                height: '56%',
                width:
                  selectedId === PaymentsDateFilterOption.Date_Range
                    ? '38%'
                    : '25%',
                marginRight: '1%',
              }}
            >
              {selectedId === PaymentsDateFilterOption.Date_Range ? (
                <DateRangePicker
                  placeholder={dateRange}
                  selectedId={PaymentsDateFilterOption.Date_Range}
                />
              ) : (
                <DateRangePicker
                  placeholder={selectedId}
                  selectedId={selectedId}
                />
              )}
            </View>
          }
        >
          <DateFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
            selectedId={selectedId}
          />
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
