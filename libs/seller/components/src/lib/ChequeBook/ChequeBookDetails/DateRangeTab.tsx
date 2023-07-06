import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { AnalyticsService } from '@zonofi/seller-utilities';

const DayTab = (props) => {
  const {
    onShowStartDatePicker,
    onShowEndDatePicker,
    isSearchOpen,
    startDate,
    endDate,
    setOpenDateRange,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  return (
    <View style={{ marginTop: !isSearchOpen ? 20 : 0 }}>
      {!isSearchOpen && (
        <TouchableOpacity
          onPress={() => {
            setOpenDateRange(true);
            AnalyticsService.logEvent({
              category: 'ChequeBook',
              action: 'cheque_daterange_calendar_opened',
            });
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
                type="material-community"
                name="calendar-month"
                size={18}
                color="#9295a5"
              />
              <Text
                style={[
                  fontSize.p1,
                  fonts.regular,
                  { color: colors.white, marginLeft: 10 },
                ]}
              >
                {`${moment(startDate).format('DD MMM YYYY')} • ${moment(
                  endDate
                ).format('DD MMM YYYY')}`}
              </Text>
              <Icon
                type="material-community"
                name="pencil-outline"
                size={20}
                color="#9295a5"
                style={{ marginLeft: 'auto' }}
              />
            </View>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};
const styles = EStyleSheet.create({
  dateInputStyle: {
    // width: '138rem',
    flex: 1,
    height: '40rem',
    borderRadius: '6rem',
    borderColor: '#34353e',
    borderWidth: 1.5,
    padding: '8rem',
    marginHorizontal: '8rem',
    alignItems: 'center',
    flexDirection: 'row',
    // justifyContent: 'space-between',
  },
});

export default DayTab;
