import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Appbar } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import moment from 'moment';

/* eslint-disable-next-line */
export interface ChequeBookDateRangeTabProps {
  onShowStartDatePicker: any;
  onShowEndDatePicker: any;
  isSearchOpen: any;
  startDate: any;
  endDate: any;
  setOpenDateRange: any;
}

export const ChequeBookDateRangeTab: React.FC<ChequeBookDateRangeTabProps> = ({
  onShowStartDatePicker,
  onShowEndDatePicker,
  isSearchOpen,
  startDate,
  endDate,
  setOpenDateRange,
}) => {
  return (
    <View style={{ marginTop: !isSearchOpen ? 20 : 0 }}>
      {!isSearchOpen && (
        <TouchableOpacity
          onPress={() => {
            setOpenDateRange(true);
            // AnalyticsService.logEvent({
            //   category: 'ChequeBook',
            //   action: 'cheque_daterange_calendar_opened',
            // });
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 10,
            justifyContent: 'space-between',
            marginBottom: isSearchOpen ? 15 : 0,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View style={styles.dateInputStyle}>
              <Icon
                name="calendar-month"
                size={18}
                color="#9295a5"
                type={'material-community'}
              />
              <Text
                style={[
                  {
                    color: colors.white.color,
                    marginLeft: 10,
                    ...fontConfig.default.regular,
                    fontSize: 14,
                  },
                ]}
              >
                {`${moment(startDate).format('DD MMMM YYYY')} • ${moment(
                  endDate
                ).format('DD MMMM YYYY')}`}
              </Text>
              <Icon
                name="pencil-outline"
                size={20}
                color="#9295a5"
                style={{ marginLeft: 'auto' }}
                type={'material-community'}
              />
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dateInputStyle: {
    // width: '138rem',
    flex: 1,
    height: '40rem',
    borderRadius: 6,
    borderColor: '#34353e',
    borderWidth: 1.5,
    padding: '8rem',
    marginHorizontal: '8rem',
    alignItems: 'center',
    flexDirection: 'row',
    // justifyContent: 'space-between',
  },
});

export default ChequeBookDateRangeTab;
