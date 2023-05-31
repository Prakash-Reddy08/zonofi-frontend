import React, { useContext } from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../colors';
import Popup from 'reactjs-popup';
import DateFilterPickerModal from '../../Payments/PaymentTransactionsList/DateFilter/DateFilterPickerModal';
import { PaymentsDateFilterOption } from '../../Payments/types/enums';
import { DateRangePicker } from '../../Invoices';
import { SmartFilter } from '@zonofi/seller-utilities';

import {
  ArithmeticOperatorInputOptions,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { FilterIcon } from '../../Icons';

interface ReceivingPaymentsHeaderProps {
  getDateSelectedId: (dateSelectedId: string) => void;
  selectedId: string;
  dateRange: string;
}

const ReceivingPaymentsHeader: React.FC<ReceivingPaymentsHeaderProps> = ({
  getDateSelectedId,
  selectedId,
  dateRange,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.mainView,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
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
          <SmartFilter
            listInputItemOptions={[ListInputItemOptions.teamMembers]}
            arithmeticInputItemOptions={[
              ArithmeticOperatorInputOptions.receivedAmount,
            ]}
            icon={<FilterIcon />}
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
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '55%',
    zIndex: -1,
    borderRadius:'4px',
  },
});

export default ReceivingPaymentsHeader;
