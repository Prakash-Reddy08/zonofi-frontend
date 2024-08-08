import React from 'react';
import OrderCard from '../components/orderCard';
import { cardDetails } from '../dummyData';
import { getFormattedAmount } from '@zonofi/common';

const formatValues = ['Total Order Value', 'Average Order Value'];

const OrderCardSection = () => {
  return (
    <div style={{ display: 'flex' }}>
      {cardDetails.map((eachCard) => {
        const updateValue = formatValues.includes(eachCard.text)
          ? getFormattedAmount(eachCard.value)
          : eachCard.value;
        return (
          <OrderCard
            eachCardDetails={{
              id:eachCard?.id,
              text: eachCard.text,
              value: updateValue.toString(),
              upValue: eachCard.upValue.toString(),
            }}
          />
        );
      })}
    </div>
  );
};

export default OrderCardSection;