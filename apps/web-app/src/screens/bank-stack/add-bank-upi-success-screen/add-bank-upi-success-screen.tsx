import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import {
  LinearBackgroundWrapper
} from '@zonofi/design-system';
import { RedeemNowCard } from '@zonofi/payment-stack';
import { useNavigate } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';
import {RewardEntity, usePubNubService, WEBROUTES } from '@zonofi/helpers';
import {
  VacationCard
} from '@zonofi/payment-stack';
import { WEBROUTES } from '@zonofi/helpers';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankUPISuccessScreenProps {}

export const AddBankUPISuccessScreen: React.FC<
  AddBankUPISuccessScreenProps
> = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const navigateToOfferScreen = () => {
    navigate(WEBROUTES.OFFERS);
  };
  const [pubNubResponse] = usePubNubService();
  const [rewards, setRewards] = useState({ coins: 0, cashback: 0 });

  useEffect(() => {
    if (pubNubResponse && pubNubResponse.data) {
      console.error(pubNubResponse.entity);
      if (pubNubResponse.entity === RewardEntity.COINS)
        setRewards((rewards) => ({
          ...rewards,
          coins: pubNubResponse.data.amount,
        }));
      else
        setRewards((rewards) => ({
          ...rewards,
          cashback: pubNubResponse.data.amount,
        }));
    }
  }, [pubNubResponse]);
  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddBankUPISuccessCard />
        {rewards.coins && <RedeemNowCard
          triggerNavigation={navigateToOfferScreen}
          coinsReceived ={rewards.coins}
        />}
        <VacationCard/>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});
