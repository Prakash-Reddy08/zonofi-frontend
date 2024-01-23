import { DateRangeCalendar } from '@zonofi/seller-design-system';
import { DetailsItem, CustomPopUp, ThemeContext, colors } from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useState, useRef, useMemo } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { PopupActions } from 'reactjs-popup/dist/types';
import { handleResize } from '../helpers';

interface DisplayCard {
  cardInfo: any;
  key: number;
}

interface DateRange {
  startDate: Date;
  endDate: Date;
}

const defaultDateRange = {
  startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

const checkIsEqualTime = (
  firstDateRange: DateRange,
  secondDateRange: DateRange
) => {
  const startDate1 = moment(firstDateRange.startDate).format('YYYY-MM-DD');
  const endDate1 = moment(firstDateRange.endDate).format('YYYY-MM-DD');
  const startDate2 = moment(secondDateRange.startDate).format('YYYY-MM-DD');
  const endDate2 = moment(secondDateRange.endDate).format('YYYY-MM-DD');
  if (startDate1 === startDate2 && endDate1 === endDate2) {
    return true;
  }
  return false;
};

export const DisplayCard: React.FC<DisplayCard> = ({ cardInfo, key }) => {
  const { theme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  const popupRef = useRef<PopupActions>();
  const calenderTextContent = useMemo(
    () =>
      checkIsEqualTime(defaultDateRange, cardInfo.dateRange)
        ? 'This month'
        : `${moment(cardInfo.dateRange?.startDate).format('Do MMM')} to
   ${moment(cardInfo.dateRange?.endDate).format('Do MMM YY')}`,
    [cardInfo.dateRange]
  );

  const fontSize = useMemo(() => handleResize(), [window.innerWidth]);

  return (
    <View
      key={key}
      style={[
        styles.card,
        styles.flexRow,
        {
          backgroundColor: cardInfo.backgroundColor,
        },
      ]}
    >
      <View
        style={{
          width: 8,
          height: '100%',
          backgroundColor: cardInfo.leftBarColor,
          borderTopLeftRadius: 8,
          borderBottomLeftRadius: 8,
        }}
      ></View>
      {/* left section */}
      <View style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 12,
          }}
        >
          <Text
            style={{
              fontSize: fontSize?.md,
              ...theme.fontConfig.regular,
              paddingHorizontal: 10,
            }}
          >
            {cardInfo.heading}
          </Text>
          <View>
            <TouchableOpacity
              style={[
                styles.flexRow,
                styles.alignCenter,
                styles.justifyBetween,
              ]}
            >
              <CustomPopUp
                popupRef={popupRef}
                icon={
                  <View
                    style={[
                      styles.flexRow,
                      styles.justifyBetween,
                      { paddingHorizontal: 10, alignItems: 'center' },
                    ]}
                  >
                    <Text
                      numberOfLines={1}
                      style={{
                        fontSize: fontSize?.md,
                        textAlign: 'right',
                        ...theme.fontConfig.regular,
                        color: theme.text.primary,
                      }}
                    >
                      {calenderTextContent}
                    </Text>
                    <View style={{ marginLeft: 4 }}>
                      <Icon
                        type={'entypo'}
                        name={open ? 'chevron-thin-up' : 'chevron-thin-down'}
                        size={fontSize?.sm}
                        color={theme.text.primary}
                      />
                    </View>
                  </View>
                }
                event="click"
                arrow={false}
                content={
                  <DateRangeCalendar
                    closeDialog={() => {
                      setOpen(false);
                      popupRef.current?.close();
                    }}
                    startDate={cardInfo.dateRange?.startDate}
                    endDate={cardInfo.dateRange?.endDate}
                    setDateSelectionRange={cardInfo.setDateRange}
                    isGlobal={false}
                    defaultDateRange={defaultDateRange}
                    maxDate={new Date()}
                  />
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={{
            paddingVertical: 16,
          }}
        >
          <DetailsItem
            key={cardInfo.details[1].key}
            value={cardInfo.details[1].value}
            fullAmount={cardInfo.details[1].fullAmount}
            headingFontSize={fontSize.sm}
            valueFontSize={fontSize.md}
            textColor={theme.text.primary}
            headingFont={theme.fontConfig.regular}
            valueFont={theme.fontConfig.bold}
            marginVertical={0}
          />
          <DetailsItem
            key={cardInfo.details[0].key}
            value={cardInfo.details[0].value}
            fullAmount={cardInfo.details[0].fullAmount}
            headingFontSize={fontSize.sm}
            valueFontSize={fontSize.xs}
            textColor={cardInfo.details[0].textColor}
            headingFont={theme.fontConfig.regular}
            valueFont={theme.fontConfig.regular}
            marginVertical={0}
          />
        </View>
      </View>
      {/* right section */}
    </View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  alignCenter: {
    alignItems: 'center',
  },
  width100Percent: {
    width: '100%',
  },
  card: {
    width: '32%',
    shadowColor: '#0000000A',
    shadowRadius: 20,
    borderColor: '#C9CCD680',
    borderWidth: 1,
    borderRadius: 8,
    // marginHorizontal: 20,
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
});
