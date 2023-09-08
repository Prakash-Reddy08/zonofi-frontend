import {
  Avatar,
  DetailsItem,
  ThemeContext,
  colors,
  fontConfig,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';

const displayCard = (theme: any, cardInfo: any, index: number) => {
  return (
    <View
      key={index}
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
          key="total orders"
          heading="Total Orders"
          value="100"
          valueFontSize={24}
          textColor={theme.text.primary}
          valueFont={theme.fontConfig.bold}
        />
      </View>
      <View style={{ width: '50%' }}>
        <Text
          style={{
            textAlign: 'right',
            fontSize: 16,
            ...theme.fontConfig.semiBold,
          }}
        >
          {cardInfo.tooltipText}
        </Text>
        <DetailsItem
          key="total orders"
          heading="Total Orders Amount"
          value={getFormattedAmount(50000)}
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
  const summary = [
    {
      backgroundColor: '#E1F9DC',
      heading: 'Cumulative Orders',
      tooltipText: 'This Month',
      details: [
        {
          key: '0',
          heading: 'Total Orders',
          value: '100',
          valueFontSize: 24,
          textColor: theme.text.primary,
          valueFont: theme.fontConfig.bold,
        },
        {
          key: '1',
          heading: 'Total Orders',
          value: getFormattedAmount(50000),
          valueFontSize: 24,
          textColor: theme.text.primary,
          valueFont: theme.fontConfig.bold,
        },
      ],
    },
    {
      backgroundColor: '#D4DEF6',
      heading: 'Cumulative Claims',
      tooltipText: 'This Month',
      details: [
        {
          key: '0',
          heading: 'Total Returns',
          value: '100',
          valueFontSize: 24,
          textColor: theme.text.primary,
          valueFont: theme.fontConfig.bold,
        },
        {
          key: '1',
          heading: 'Total Returns Amount',
          value: getFormattedAmount(50000),
          valueFontSize: 24,
          textColor: theme.text.primary,
          valueFont: theme.fontConfig.bold,
        },
      ],
    },
  ];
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
          <Avatar title="Sridhar" size={70} />
          <View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="account"
                type="material-community"
                size={16}
                color={colors.grey.color}
              />{' '}
              <Text style={{ ...theme.fontConfig.semiBold, fontSize: 24 }}>
                Venkateswar Rao
              </Text>
            </View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="phone"
                type="entypo"
                size={16}
                color={colors.grey.color}
              />
              <Text style={{ color: colors.grey.color }}>+91 1234567800</Text>
            </View>
            <View style={[styles.flexRow, styles.alignCenter, styles.gap10]}>
              <Icon
                name="mail"
                type="entypo"
                size={16}
                color={colors.grey.color}
              />
              <Text  style={{ color: colors.grey.color }}>venky@gmail.com</Text>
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
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
              color: colors.steelBlue.color,
            }}
          >
            My Account
          </Text>
        </View>
      </View>
      {summary.map((details, index) => {
        return displayCard(theme, details, index);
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
