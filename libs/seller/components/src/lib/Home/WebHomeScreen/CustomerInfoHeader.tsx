import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {
  getLinkedWorkspaces,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetCumulativeOrdersMutation,
  useGetCumulativeReturnsMutation,
} from '@zonofi/seller-rtk-store';
import {
  Avatar,
  CustomPopUp,
  DetailsItem,
  Theme,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import moment from 'moment';
import { DateRangeCalendar } from '@zonofi/seller-design-system';
import { PopupActions } from 'reactjs-popup/dist/types';

interface DateRange {
  startDate: Date;
  endDate: Date;
}
interface DisplayCard {
  theme: Theme;
  cardInfo: any;
  key: number;
  fontSize: number;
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

const DisplayCard: React.FC<DisplayCard> = ({
  theme,
  cardInfo,
  key,
  fontSize,
}) => {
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

  return (
    <View
      key={key}
      style={[
        styles.card,
        styles.flexRow,
        { justifyContent: 'space-between', alignItems: 'center' },
        {
          backgroundColor: cardInfo.backgroundColor,
          paddingHorizontal: 20,
          paddingTop: 20,
        },
      ]}
    >
      {/* left section */}
      <View>
        <Text
          style={{
            fontSize: fontSize,
            ...theme.fontConfig.semiBold,
          }}
        >
          {cardInfo.heading}
        </Text>
        <DetailsItem
          key={cardInfo.details[0].key}
          heading={cardInfo.details[0].heading}
          value={cardInfo.details[0].value}
          headingFontSize={fontSize - 2}
          valueFontSize={fontSize + 8}
          textColor={theme.text.primary}
          headingFont={theme.fontConfig.regular}
          valueFont={theme.fontConfig.bold}
          padding={true}
        />
      </View>
      {/* left section */}
      <View>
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
                    fontSize: fontSize,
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
                    size={14}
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
        <DetailsItem
          key={cardInfo.details[1].key}
          heading={cardInfo.details[1].heading}
          value={cardInfo.details[1].value}
          headingFontSize={fontSize - 2}
          valueFontSize={fontSize + 8}
          textColor={theme.text.primary}
          headingFont={theme.fontConfig.regular}
          valueFont={theme.fontConfig.bold}
          padding={true}
        />
      </View>
    </View>
  );
};

export const CustomerInfoHeader = () => {
  const { theme } = useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const navigate = useNavigate();
  const [orderTimeRange, setOrderTimeRange] = useState(defaultDateRange);
  const [returnTimeRange, setReturnTimeRange] = useState(defaultDateRange);
  const [fetchCumulativeOrders, cumulativeOrdersResponse] =
    useGetCumulativeOrdersMutation();
  const [fetCumulativeReturns, cumulativeReturnsResponse] =
    useGetCumulativeReturnsMutation();

  useEffect(() => {
    const formattedStartDate = moment(orderTimeRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(orderTimeRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetchCumulativeOrders({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      body: {
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      },
    });
  }, [orderTimeRange]);

  useEffect(() => {
    const formattedStartDate = moment(returnTimeRange.startDate).format(
      'YYYY-MM-DD'
    );
    const formattedEndDate = moment(returnTimeRange.endDate).format(
      'YYYY-MM-DD'
    );

    fetCumulativeReturns({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: linkedWorkspaces?.[0]?.principalWorkspaceId ?? '',
      body: {
        startDate: formattedStartDate,
        endDate: formattedEndDate,
      },
    });
  }, [returnTimeRange]);

  const summary = useMemo(
    () => [
      {
        backgroundColor: '#E1F9DC',
        heading: 'Cumulative Orders',
        dateRange: orderTimeRange,
        setDateRange: setOrderTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Orders',
            value: cumulativeOrdersResponse.data?.totalOrders ?? 0,
          },
          {
            key: '1',
            heading: 'Total Orders Amount',
            value: getFormattedAmount(
              Number(cumulativeOrdersResponse.data?.totalOrderedAmount ?? 0)
            ),
          },
        ],
      },
      {
        backgroundColor: '#D4DEF6',
        heading: 'Cumulative Claims',
        dateRange: returnTimeRange,
        setDateRange: setReturnTimeRange,
        details: [
          {
            key: '0',
            heading: 'Total Returns',
            value: cumulativeReturnsResponse.data?.totalReturns ?? 0,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value: getFormattedAmount(
              Number(cumulativeReturnsResponse.data?.totalReturnAmount ?? 0)
            ),
          },
        ],
      },
    ],
    [
      cumulativeOrdersResponse,
      cumulativeReturnsResponse,
      orderTimeRange,
      returnTimeRange,
    ]
  );

  const [fontSize, setFontSize] = useState(24);

  function handleResize() {
    if (window.innerWidth >= 1900) {
      setFontSize(23);
    } else if (window.innerWidth < 1900 && window.innerWidth >= 1750) {
      setFontSize(20);
    } else if (window.innerWidth < 1750 && window.innerWidth >= 1550) {
      setFontSize(18);
    } else if (window.innerWidth < 1550 && window.innerWidth >= 1300) {
      setFontSize(15);
    } else {
      setFontSize(13);
    }
  }

  useEffect(() => {
    handleResize();
  }, []);

  useEffect(() => {
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });

  return (
    <View
      style={[
        styles.flexRow,
        styles.justifyBetween,
        styles.width100Percent,
        { marginVertical: 12 },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.zonoWhite.color,
            paddingTop: 20,
            // flex: 1,
            justifyContent: 'space-between',
          },
        ]}
      >
        <View style={[styles.flexRow, { paddingHorizontal: 20 }]}>
          {userData?.profilePic ? (
            <Image
              source={{ uri: userData?.profilePic }}
              style={{
                width: 70,
                height: 70,
                borderRadius: 35,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          ) : (
            <Avatar
              title={userData?.firstName ? userData.firstName : 'N/A'}
              size={70}
            />
          )}
          <View style={[{ paddingLeft: 20 }]}>
            <View
              style={[
                styles.flexRow,
                styles.alignCenter,
                { paddingRight: 10, paddingVertical: 1 },
              ]}
            >
              <Icon
                name="account"
                type="material-community"
                size={16}
                color={colors.gray.primary}
              />{' '}
              <Text
                style={{ ...theme.fontConfig.semiBold, fontSize: fontSize }}
              >
                {userData?.firstName ? userData.firstName : 'N/A'}
              </Text>
            </View>
            <View
              style={[
                styles.flexRow,
                styles.alignCenter,
                { paddingRight: 10, paddingVertical: 1 },
              ]}
            >
              <Icon
                name="phone"
                type="entypo"
                size={16}
                color={colors.gray.primary}
              />
              <Text style={{ color: colors.gray.primary }}>{`+91 ${
                userData?.mobile?.slice(3) ?? ''
              }`}</Text>
            </View>
            <View
              style={[
                styles.flexRow,
                styles.alignCenter,
                { paddingRight: 10, paddingVertical: 1 },
              ]}
            >
              <Icon
                name="mail"
                type="entypo"
                size={16}
                color={colors.gray.primary}
              />
              <Text style={{ color: colors.gray.primary }}>
                {userData?.email ? userData.email : 'N/A'}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={[
            styles.flexRow,
            styles.justifyBetween,
            styles.alignCenter,
            styles.padHorizontal10,
            {
              backgroundColor: colors.chineseWhite.opacity40,
              //  height: '20%'
              alignContent: 'flex-end',
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => navigate('/admin/myAccount/firmDetails')}
          >
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 12,
                color: colors.steelBlue.color,
              }}
            >
              My Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {summary.map((details, index) => {
        return (
          <DisplayCard
            fontSize={fontSize}
            theme={theme}
            cardInfo={details}
            key={index}
          />
        );
      })}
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
    shadowColor: '#000000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    borderColor: '#C9CCD6',
    borderWidth: 1,
    borderRadius: 8,
    // marginHorizontal: 20,
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
});
