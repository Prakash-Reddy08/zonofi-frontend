import React from 'react';
import { ScrollView, useWindowDimensions, StyleSheet } from 'react-native';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import { DownloadCard, TripCard } from '@zonofi/payment-stack';
import { useSearchParams } from 'react-router-dom';
import { AddBankUPISuccessCard } from '@zonofi/bank-stack';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface AddBankUPISuccessScreenProps {}

export const AddBankUPISuccessScreen: React.FC<
  AddBankUPISuccessScreenProps
> = () => {
  const { width } = useWindowDimensions();
  const [searchParams] = useSearchParams();

  return (
    <LinearBackgroundWrapper>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContainer, { width: width }]}
      >
        <AddBankUPISuccessCard />
        <DownloadCard />
        <TripCard />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    alignItems: 'center',
  },
});
