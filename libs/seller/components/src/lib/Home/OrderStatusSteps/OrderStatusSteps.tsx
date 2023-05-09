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

const OrderStatusSteps = () => {
  const data = [
    {
      stepNumber: '1',
      stepTitle: 'Search Products',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
      isLastStep: false,
    },
    {
      stepNumber: '2',
      stepTitle: 'Add products to cart',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
      isLastStep: false,
    },
    {
      stepNumber: '3',
      stepTitle: 'Review cart',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
      isLastStep: false,
    },
    {
      stepNumber: '4',
      stepTitle: 'Checkout',
      stepText:
        'Explore our vast selection of high-quality products and find exactly what you need to purcahse',
      isLastStep: true,
    },
  ];
  return (
    <FlatList
      data={data}
      renderItem={(item) => <OrderStatusStep data={item} />}
      keyExtractor={(item) => item?.stepNumber}
    />
  );
};

const styles = StyleSheet.create({});

export default OrderStatusSteps;
