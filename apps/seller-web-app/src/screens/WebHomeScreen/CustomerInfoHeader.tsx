import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import {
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
const defaultDateRange = {
  startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
  endDate: new Date(moment().format('YYYY-MM-DD')),
};

interface DisplayCard {
  theme: Theme;
  cardInfo: any;
  key: number;
}
const DisplayCard: React.FC<DisplayCard> = ({ theme, cardInfo, key }) => {
  const [open, setOpen] = useState(false);
  return (
    <View
      key={key}
      style={[
        styles.card,
        styles.flexRow,
        { backgroundColor: cardInfo.backgroundColor, padding: 20 },
      ]}
    >
      <View style={{ width: '50%' }}>
        <Text
          style={{
            textAlign: 'left',
            fontSize: 16,
            ...theme.fontConfig.semiBold,
          }}
        >
          {cardInfo.heading}
        </Text>
        <DetailsItem
          key={cardInfo.details[0].key}
          heading={cardInfo.details[0].heading}
          value={cardInfo.details[0].value}
          valueFontSize={24}
          textColor={theme.text.primary}
          valueFont={theme.fontConfig.bold}
        />
      </View>
      <View style={{ width: '50%' }}>
        <TouchableOpacity
          style={[styles.flexRow, styles.alignCenter, styles.justifyBetween]}
        >
          <CustomPopUp
            icon={
              <View style={[styles.flexRow, styles.gap10]}>
                <View>
                  <Icon
                    type={'antdesign'}
                    name={'calendar'}
                    size={16}
                    color={theme.filter.text}
                  />
                </View>
                <Text
                  style={{
                    fontSize: 16,
                    textAlign: 'right',
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  {moment(cardInfo.dateRange?.startDate).format('Do MMM')}
                  {' to '}{' '}
                  {moment(cardInfo.dateRange?.endDate).format('Do MMM YY')}
                </Text>
                <View>
                  <Icon
                    type={'antdesign'}
                    name={open ? 'caretup' : 'caretdown'}
                    size={12}
                    color={colors.manatee.color}
                  />
                </View>
              </View>
            }
            event="click"
            arrow={false}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            content={
              open && (
                <DateRangeCalendar
                  closeDialog={() => setOpen(false)}
                  startDate={cardInfo.dateRange?.startDate}
                  endDate={cardInfo.dateRange?.endDate}
                  setDateSelectionRange={cardInfo.setDateRange}
                  isGlobal={false}
                />
              )
            }
          />
        </TouchableOpacity>
        <DetailsItem
          key={cardInfo.details[1].key}
          heading={cardInfo.details[1].heading}
          value={cardInfo.details[1].value}
          valueFontSize={24}
          textColor={theme.text.primary}
          valueFont={theme.fontConfig.bold}
        />
      </View>
    </View>
  );
};

export const CustomerInfoHeader = () => {
  const { theme } = useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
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
      workspaceId: workspaceId,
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
      workspaceId: workspaceId,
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
            value: cumulativeOrdersResponse.isLoading
              ? '...'
              : cumulativeOrdersResponse.data?.totalOrders ?? 0,
            valueFontSize: 24,
            textColor: theme.text.primary,
            valueFont: theme.fontConfig.bold,
          },
          {
            key: '1',
            heading: 'Total Orders Amount',
            value: cumulativeOrdersResponse.isLoading
              ? '...'
              : getFormattedAmount(
                  Number(cumulativeOrdersResponse.data?.totalOrderedAmount ?? 0)
                ),
            valueFontSize: 24,
            textColor: theme.text.primary,
            valueFont: theme.fontConfig.bold,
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
            value: cumulativeReturnsResponse.isLoading
              ? '...'
              : cumulativeReturnsResponse.data?.totalReturns ?? 0,
            valueFontSize: 24,
            textColor: theme.text.primary,
            valueFont: theme.fontConfig.bold,
          },
          {
            key: '1',
            heading: 'Total Returns Amount',
            value: cumulativeReturnsResponse.isLoading
              ? '...'
              : getFormattedAmount(
                  Number(cumulativeReturnsResponse.data?.totalReturnAmount ?? 0)
                ),
            valueFontSize: 24,
            textColor: theme.text.primary,
            valueFont: theme.fontConfig.bold,
          },
        ],
      },
    ],
    [
      cumulativeOrdersResponse,
      cumulativeReturnsResponse,
      orderTimeRange,
      returnTimeRange,
      theme,
    ]
  );

  return (
    <View
      style={[
        styles.flexRow,
        styles.width100Percent,
        styles.justifyBetween,
        { height: 130 },
      ]}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.zonoWhite.color,
            paddingTop: 20,
          },
        ]}
      >
        <View
          style={[
            styles.flexRow,
            styles.justifyBetween,
            { height: '80%', paddingHorizontal: 20 },
          ]}
        >
          {userData.profilePic ? (
            <Image
              source={{ uri: userData?.profilePic }}
              style={{
                width: 50,
                height: 50,
                borderRadius: 50,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          ) : (
            <Avatar title={userData.firstName ?? ''} size={50} />
          )}
          <View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="account"
                type="material-community"
                size={16}
                color={colors.gray.primary}
              />{' '}
              <Text style={{ ...theme.fontConfig.semiBold, fontSize: 24 }}>
                {userData.firstName}
              </Text>
            </View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="phone"
                type="entypo"
                size={16}
                color={colors.gray.primary}
              />
              <Text style={{ color: colors.gray.primary }}>{`+91 ${
                userData.mobile?.slice(3) ?? ''
              }`}</Text>
            </View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="mail"
                type="entypo"
                size={16}
                color={colors.gray.primary}
              />
              <Text style={{ color: colors.gray.primary }}>
                {userData?.email ?? ''}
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
            { backgroundColor: colors.chineseWhite.opacity40, height: '20%' },
          ]}
        >
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
              color: theme.text.primary,
            }}
          >
            Last login: Today, 03:30 PM
          </Text>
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
        return <DisplayCard theme={theme} cardInfo={details} key={index} />;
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
  gap20: {
    //@ts-ignore
    gap: 20,
  },
  gap10: {
    //@ts-ignore
    gap: 10,
  },
  width100Percent: {
    width: '100%',
  },
  card: {
    // width: 370,
    // Background color
    width: '30%',
    shadowColor: '#000000', // Box shadow color
    shadowOpacity: 0.1, // Box shadow opacity
    shadowRadius: 20, // Box shadow radius
    borderColor: '#C9CCD6', // Border color
    borderWidth: 1, // Border width
    borderRadius: 8, // Border radius
  },
  padHorizontal10: {
    paddingHorizontal: 10,
  },
});

/*
top: 109px;
left: 884px;
width: 372px;
height: 131px;

 UI Properties 
background: var(---d4def6) 0% 0% no-repeat padding-box;
background: #D4DEF6 0% 0% no-repeat padding-box;
box-shadow: 0px 0px 20px #0000000A;
border: 1px solid #C9CCD680;
border-radius: 8px;
opacity: 1;
*/
