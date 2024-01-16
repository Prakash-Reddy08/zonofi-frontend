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
  selected: number;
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

export const DisplayCard: React.FC<DisplayCard> = ({
  cardInfo,
  key,
  selected,
}) => {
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
        { justifyContent: 'space-between', alignItems: 'center' },
        {
          backgroundColor: cardInfo.backgroundColor,
          paddingHorizontal: 16,
          paddingVertical: 10,
          marginRight: selected === 0 ? 20 : 0,
          marginBottom: selected === 0 ? 20 : 0,
        },
      ]}
    >
      {/* left section */}
      <View>
        <Text
          style={{
            fontSize: fontSize?.md,
            ...theme.fontConfig.semiBold,
            paddingHorizontal: 10,
          }}
        >
          {cardInfo.heading}
        </Text>
        <DetailsItem
          key={cardInfo.details[0].key}
          heading={cardInfo.details[0].heading}
          value={cardInfo.details[0].value}
          fullAmount={cardInfo.details[0].fullAmount}
          headingFontSize={fontSize.sm}
          valueFontSize={fontSize.xl}
          textColor={theme.text.primary}
          headingFont={theme.fontConfig.regular}
          valueFont={theme.fontConfig.bold}
          padding={true}
        />
      </View>
      {/* left section */}
      <View>
        {cardInfo.heading === 'Cumulative Claims' ? (
          <span
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <span></span>
            <span
              style={{
                padding: 8,
                borderRadius: 4,
                width: 100,
                textAlign: 'center',
                backgroundColor: '#F9E9D4',
                display: 'inline-block',
                ...{
                  fontSize: 12,
                  ...theme.fontConfig.bold,
                  color: '#A37151',
                },
              }}
            >
              COMING SOON
            </span>
          </span>
        ) : (
          <TouchableOpacity
            style={[styles.flexRow, styles.alignCenter, styles.justifyBetween]}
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
                      ...theme.fontConfig.semiBold,
                    }}
                  >
                    {calenderTextContent}
                  </Text>
                  <View style={{ marginLeft: 4 }}>
                    <Icon
                      type={'entypo'}
                      name={open ? 'chevron-thin-up' : 'chevron-thin-down'}
                      size={fontSize?.md}
                      color={colors.manatee.color}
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
        )}
        {/* <TouchableOpacity
          style={[styles.flexRow, styles.alignCenter, styles.justifyBetween]}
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
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  {calenderTextContent}
                </Text>
                <View style={{ marginLeft: 4 }}>
                  <Icon
                    type={'entypo'}
                    name={open ? 'chevron-thin-up' : 'chevron-thin-down'}
                    size={fontSize?.md}
                    color={colors.manatee.color}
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
        </TouchableOpacity> */}
        <DetailsItem
          key={cardInfo.details[1].key}
          heading={cardInfo.details[1].heading}
          value={cardInfo.details[1].value}
          fullAmount={cardInfo.details[1].fullAmount}
          headingFontSize={fontSize.sm}
          valueFontSize={fontSize.xl}
          textColor={theme.text.primary}
          headingFont={theme.fontConfig.regular}
          valueFont={theme.fontConfig.bold}
          padding={true}
        />
      </View>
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
    minWidth: 390,
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    borderColor: '#C9CCD6',
    borderWidth: 1,
    borderRadius: 8,
    height: 120,
    // marginHorizontal: 20,
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
});
