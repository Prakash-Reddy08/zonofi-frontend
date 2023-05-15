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
import OrderStatusStep from '../OrderStatusStep/OrderStatusStep';
import StepIndicator from 'react-native-step-indicator';
import { Z_SVGS } from 'libs/seller/design-system/src/lib/assets';

const OrderStatusSteps = () => {
  const customStyles = {
    stepIndicatorSize: 60,
    currentStepIndicatorSize: 60,
    separatorStrokeWidth: 2,
    stepStrokeUnFinishedColor: colors.onyx.color,
    stepStrokeCurrentColor: colors.transparent.color,
    stepStrokeFinishedColor: colors.pearlAqua.color,
    stepIndicatorCurrentColor: colors.transparent.color,
    stepIndicatorUnFinishedColor: colors.transparent.color,
    stepIndicatorFinishedColor: colors.transparent.color,
    separatorFinishedColor: colors.pearlAqua.color,
    separatorUnFinishedColor: colors.onyx.color,
  };
  const renderStepIndicator = (data) => {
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
    </View>;
  };
  const data = [
    {
      stepNumber: '1',
      stepTitle: 'Search Products',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
    },
    {
      stepNumber: '2',
      stepTitle: 'Add products to cart',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
    },
    {
      stepNumber: '3',
      stepTitle: 'Review cart',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
    },
    {
      stepNumber: '4',
      stepTitle: 'Checkout',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
    },
  ];

  return (
    // <FlatList
    //   data={data}
    //   renderItem={(item) => <OrderStatusStep data={item} />}
    //   keyExtractor={(item) => item?.stepNumber}
    // />

    <StepIndicator
      currentPosition={1}
      stepCount={4}
      renderStepIndicator={({ data }) => renderStepIndicator(item)}
      data={data}
    />
  );
};

const styles = StyleSheet.create({
  stepContainer: {
    borderWidth: 2,
    height: wp(10),
    width: wp(10),
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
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

export default OrderStatusSteps;
