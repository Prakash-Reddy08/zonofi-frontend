import React, { useState } from 'react';
import { GradientView } from '@zonofi/shared';
import {
  OrderHeader,
  OrderList,
  RenderActionRow,
} from '@zonofi/commerce-order-stack';
import moment from 'moment';

interface OrderScreenProps {
  prop1?: string;
}

export const OrderScreen: React.FC<OrderScreenProps> = () => {
  const getInitialStartDate = moment().subtract(29, 'days').toDate();
  const getInitialEndDate = new Date();
  const [startDate, setStartDate] = useState(getInitialStartDate);
  const [endDate, setEndDate] = useState(getInitialEndDate);
  const [sortValue, setSortValue] = useState('Show All');

  return (
    <GradientView>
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
    </GradientView>
  );
};
