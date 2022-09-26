import React, { useEffect, useState } from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/zono-money-design-system';
import { CardVariant, DownloadCard } from '@zonofi/zono-money-payment-stack';
import { useNavigate } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/zono-money-bank-stack';
import {
  RewardEntity,
  usePubNubService,
  WEBROUTES,
} from '@zonofi/zono-money-helpers';
import { VacationCard } from '@zonofi/zono-money-payment-stack';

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
        <DownloadCard coinsReceived={rewards.coins} />
        <VacationCard />
        <DownloadCard variant={CardVariant.withdownload_button} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});
