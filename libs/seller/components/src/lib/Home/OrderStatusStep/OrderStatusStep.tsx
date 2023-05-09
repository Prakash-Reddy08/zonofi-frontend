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
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const OrderStatusStep = (data: any) => {
  console.log('datadata', data);
  return (
    <View style={styles.container}>
      <View style={styles.step}>
        <View style={styles.circle}>
          <Text style={styles.number}>{data?.data?.item?.stepNumber}</Text>
        </View>
        <View style={styles.stepTitle}>
          <Text
            style={{
              fontSize: 14,
              fontFamily: 'Fira Sans, SemiBold',
              color: '#FFFFFF',
              fontWeight: 'bold',
              paddingTop: '0.5%',
            }}
          >
            {data?.data?.item?.stepTitle}
          </Text>
        </View>
      </View>
      <View
        style={
          data?.data?.item?.isLastStep ? styles.lastStepText : styles.stepText
        }
      >
        <Text style={{ fontSize: 12, color: 'grey' }}>
          {data?.data?.item?.stepText && data?.data?.item?.stepText}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    width: '70%',
    height:
      window.innerHeight <= 700
        ? '96.5%'
        : window.innerHeight <= 900
        ? '98%'
        : '99.5%',
  },
  circle: {
    backgroundColor: '#ffff',
    height: 26,
    width: 26,
    borderRadius: 26,
  },
  number: {
    textAlign: 'center',
    fontSize: 18,
    height: '100%',
    textAlignVertical: 'center',
  },
  step: {
    paddingLeft: '3%',
    flexDirection: 'row',
  },
  stepTitle: {
    paddingLeft: '10px',
  },
  stepText: {
    marginVertical: '5px',
    borderLeftWidth: 5,
    padding: '5px',
    borderColor: 'white',
    marginLeft: 30,
  },
  lastStepText: {
    marginVertical: '5px',
    padding: '5px',
    marginLeft: 35,
  },
});

export default OrderStatusStep;
