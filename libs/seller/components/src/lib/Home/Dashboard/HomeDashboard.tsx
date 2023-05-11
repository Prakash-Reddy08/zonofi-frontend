import { Strings, colors } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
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
import { Z_SVGS } from '@zonofi/seller-design-system';
import OrderStatusSteps from '../OrderStatusSteps/OrderStatusSteps';
import { PNGS, SVGS } from '../../Assets';
import { useNavigation } from '@react-navigation/native';
import StepIndicatorComponent from '../OrderStatusSteps/StepIndicatorComponent';

const HomeDashborad = ({}) => {
  const navigation = useNavigation();
  const data = [
    {
      imageName: SVGS.SaleIcon,
      imageTag: 'Schemes',
    },
    {
      imageName: SVGS.InvoiceIcon,
      imageTag: 'Payments',
    },
    {
      imageName: SVGS.CheckList,
      imageTag: 'Claims',
    },
    {
      imageName: SVGS.InventoryIcon,
      imageTag: 'Products',
    },
    {
      imageName: SVGS.Directory,
      imageTag: 'Ledger',
    },
    {
      imageName: SVGS.BillIcon,
      imageTag: 'Orders',
    },
  ];
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.textView}>
          <Text style={styles.textBold}>{Strings.PLACE_ORDER}</Text>
          <Text style={styles.text}>{Strings.FIRST_ORDER_TEXT}</Text>
        </View>
        <View style={styles.orderSteps}>
          <View style={{ width: '65%' }}>
            <StepIndicatorComponent />
          </View>
          <View style={{ paddingLeft: '15%' }}>
            <img src={PNGS.SearchDirectory} height={80} width={80} />
          </View>
        </View>
        <View style={styles.header}>
          <Text
            style={{
              fontWeight: 'bold',
              fontSize: 18,
              fontFamily: 'Fira Sans, SemiBold',
              paddingTop: 15,
              color: 'white',
            }}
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
                  <View>
                    <img
                      src={item.item.imageName}
                      style={{ height: 30, width: 30 }}
                    />
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: 'Fira Sans, SemiBold',
                        color: '#FFFFFF',
                        fontWeight: 'bold',
                      }}
                    >
                      {item.item.imageTag}
                    </Text>
                  </View>
                );
              }}
            />
          </View>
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
  },
  header: {
    display: 'flex',
    marginTop: '1.5%',
    paddingTop: '1.5%',
    marginBottom: '0.5%',
    paddingBottom: '1.5%',
    backgroundColor: '#292933',
  },
  textView: {
    display: 'flex',
    alignContent: 'center',
  },
  textBold: {
    fontSize: 14,
    fontFamily: 'Fira Sans, SemiBold',
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlignVertical: 'center',
  },
  text: {
    fontSize: 12,
    fontFamily: 'Fira Sans, SemiBold',
    color: '#FFFFFF',
  },
  quickLinks: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  orderSteps: {
    display: 'flex',
    marginTop: '1.5%',
    paddingTop: '1.5%',
    marginBottom: '0.5%',
    paddingBottom: '1.5%',
    backgroundColor: '#292933',
    flexDirection: 'row',
  },
});

export default HomeDashborad;
