import { Strings, ThemeContext, colors, fontConfig } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import {
  Text,
  Modal,
  TouchableOpacity,
  View,
  Platform,
  ScrollView,
  StyleSheet,
  FlatList,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { PNGS, SVGS } from '../../Assets';
import { useNavigation } from '@react-navigation/native';
import StepIndicatorComponent from '../OrderStatusSteps/StepIndicatorComponent';

const DistributorDashboard = ({}) => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const navigation = useNavigation();
  const data = [
    {
      imageName: SVGS.SaleIcon,
      imageTag: 'Schemes',
      navigation: 'schemes',
    },
    {
      imageName: SVGS.InvoiceIcon,
      imageTag: 'Payments',
      navigation: 'checkBook',
    },
    {
      imageName: SVGS.CheckList,
      imageTag: 'Claims',
      navigation: 'claims',
    },
    {
      imageName: SVGS.InventoryIcon,
      imageTag: 'Products',
      navigation: 'products',
    },
    {
      imageName: SVGS.Directory,
      imageTag: 'Ledger',
      navigation: 'ledger',
    },
    {
      imageName: SVGS.BillIcon,
      imageTag: 'Orders',
      navigation: 'orders',
    },
  ];
  const onPress = (item) =>
    //@ts-ignore
    navigation.navigate('principal', {
      screen: item.navigation,
    });
  return (
    <View style={styles.container}>
      <View
        style={[
          { backgroundColor: theme.dropDown.background },
          ,
          styles.header,
        ]}
      >
        <View style={styles.textView}>
          <Text
            style={[
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.bold.fontFamily,
              },
              styles.placeOrderHeader,
            ]}
          >
            {Strings.PLACE_ORDER}
          </Text>
          <Text
            style={[
              styles.PlaceOrderText,
              {
                color: theme.principalCard.heading,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {Strings.FIRST_ORDER_TEXT}
          </Text>
        </View>
      </View>
      <View style={styles.orderSteps}>
        <View
          style={[
            { backgroundColor: theme.dropDown.background },
            styles.StepIndicatorView,
          ]}
        >
          <StepIndicatorComponent />
          <img
            src={PNGS.SearchDirectory}
            height={120}
            width={120}
            style={{ paddingRight: wp(12), paddingTop: hp(4) }}
          />
        </View>
      </View>
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <Text
          style={[
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              fontSize: 14,
            },
            styles.linkHeaderText,
          ]}
        >
          {' '}
          Quick Links
        </Text>
        <View style={styles.quickLinks}>
          <FlatList
            data={data}
            horizontal={true}
            contentContainerStyle={styles.quickLinks}
            renderItem={(item) => {
              return (
                <TouchableOpacity onPress={() => onPress(item.item)}>
                  <View>
                    <img
                      src={item.item.imageName}
                      style={{ height: 30, width: 30 }}
                    />
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        color: theme.text.primary,
                      }}
                    >
                      {item.item.imageTag}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    width: '100%',
    height:
      window.innerHeight <= 700
        ? '96.5%'
        : window.innerHeight <= 900
        ? '98%'
        : '99.5%',
    paddingTop: 5,
  },
  header: {
    display: 'flex',
    marginTop: hp(2),
    paddingTop: hp(1.5),
    marginBottom: hp(0.25),
    paddingBottom: hp(1.5),
    borderRadius: 8,
    paddingHorizontal: wp(1),
  },
  textView: {
    display: 'flex',
    alignContent: 'center',
  },
  quickLinks: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: hp(2),
  },
  orderSteps: {
    display: 'flex',
    paddingBottom: hp(1.5),
    flexDirection: 'row',
    marginTop: hp(0.5),
  },
  linkHeaderText: {
    fontWeight: 'bold',
    fontSize: 18,
    paddingTop: hp(2),
  },
  StepIndicatorView: { width: '100%', display: 'flex', flexDirection: 'row' },
  PlaceOrderText: { fontSize: 12, paddingLeft: wp(1), paddingTop: hp(1) },
  placeOrderHeader: {
    textAlignVertical: 'center',
    fontSize: 14,
    paddingLeft: wp(1),
  },
});

export default DistributorDashboard;
