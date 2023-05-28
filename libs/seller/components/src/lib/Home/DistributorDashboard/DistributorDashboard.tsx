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
import { PNGS, SVGS } from '../../Assets';
import { useNavigation } from '@react-navigation/native';
import StepIndicatorComponent from '../OrderStatusSteps/StepIndicatorComponent';
import { Divider } from 'react-native-paper';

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
          styles.orderSteps,
        ]}
      >
        <View style={{ paddingVertical: 16, paddingLeft: 16 }}>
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
        <Divider style={styles.divider} />
        <View style={[styles.StepIndicatorView]}>
          <StepIndicatorComponent />
          <img
            src={PNGS.SearchDirectory}
            height={120}
            width={120}
            style={{ paddingRight: '12vw', paddingTop: '4vh' }}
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
    // height:
    //   window.innerHeight <= 700
    //     ? '96.5%'
    //     : window.innerHeight <= 900
    //     ? '98%'
    //     : '99.5%',
    paddingTop: 5,
    marginTop: 8,
  },
  header: {
    display: 'flex',
    marginTop: '2vh',
    paddingTop: '1.5vh',
    marginBottom: '0.25vh',
    paddingBottom: '1.5vh',
    borderRadius: 8,
    paddingHorizontal: '1vw',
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
    paddingVertical: '2vh',
  },
  orderSteps: {
    paddingBottom: 8,
    flexDirection: 'column',
    marginTop: 8,
    borderRadius: 6,
  },
  linkHeaderText: {
    fontWeight: 'bold',
    fontSize: 18,
    paddingTop: '2vh',
  },
  StepIndicatorView: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    paddingHorizontal: '1vw',
  },
  PlaceOrderText: { fontSize: 12, paddingLeft: '1vw', paddingTop: '1vh' },
  placeOrderHeader: {
    textAlignVertical: 'center',
    fontSize: 14,
    paddingLeft: '1vw',
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
  },
});

export default DistributorDashboard;
