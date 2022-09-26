import React from 'react';
import { ScrollView, useWindowDimensions } from 'react-native';
import {
  LinearBackgroundWrapper,
  PNGS,
} from '@zonofi/zono-money-design-system';
import { useNavigate } from 'react-router-dom';
import { OfferCard } from '@zonofi/zono-money-reward-stack';

export const OffersScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();

  const offers = [
    {
      imageSrc: PNGS.Offer1,
      text: 'Pay from ZONO. Money and get a chance to win free GOA trip',
    },
    {
      imageSrc: PNGS.Offer2,
      background: '#8645D8',
      text: 'Pay from ZONO. Money and get a chance to win a OnePlus Phone',
    },
    {
      imageSrc: PNGS.Offer3,
      background: '#64E6BA',
      text: 'Pay from ZONO. Money and get a chance to win AirPods',
    },
    {
      imageSrc: PNGS.Offer4,
      background: '#A7E0FF',
      text: 'Pay from ZONO. Money and get a chance to win BOAT bluetooth headphones',
    },
  ];

  return (
    <LinearBackgroundWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <OfferCard offers={offers} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
