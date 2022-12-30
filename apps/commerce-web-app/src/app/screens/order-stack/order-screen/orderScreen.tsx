import React, { useState } from 'react';
import {
  OrderHeader,
  OrderList,
  RenderActionRow,
} from '@zonofi/commerce-order-stack';
import moment from 'moment';
import LinearGradient from 'react-native-linear-gradient';
import {Dimensions} from 'react-native';


interface OrderScreenProps {
  prop1?: string;
}


export const OrderScreen: React.FC<OrderScreenProps> = () => {
  const { width, height } = Dimensions.get('window');

  const getInitialStartDate = moment().subtract(29, 'days').toDate();
  const getInitialEndDate = new Date();
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [sortValue, setSortValue] = useState('Show All');

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        padding: 5,
        height:height
      }}
    >
      <OrderHeader />
      <RenderActionRow
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        setSortValue={setSortValue}
        sortValue={sortValue}
      />
      <OrderList />
    </LinearGradient>
  );
};
