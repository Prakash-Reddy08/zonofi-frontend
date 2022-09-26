import {
  GradientText,
  LoadingComponent,
} from '@zonofi/zono-money-design-system';
import { Item, useGetRewardCatalogueQuery } from '@zonofi/zono-money-store';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import GiftCard, { GiftCardVarients } from '../gift-card/gift-card';

/* eslint-disable-next-line */
export interface GiftsProps {
  homeScreen?: boolean;
}

// eslint-disable-next-line no-empty-pattern
export const Gifts: React.FC<GiftsProps> = ({ homeScreen = false }) => {
  const { data, isLoading } = useGetRewardCatalogueQuery();
  const getVariant = (variant: number) => {
    switch (variant) {
      case 1:
        return GiftCardVarients.simple;
      case 2:
        return GiftCardVarients.image;
      default:
        return '';
    }
  };
  return (
    <View style={styles.container}>
      {!homeScreen && <GradientText text={'Unlock Special Gifts'} />}
      {data &&
        data?.items?.items?.map((item: Item, index) => {
          return (
            <GiftCard
              key={index}
              item={item}
              variant={getVariant(item.templateVariant)}
            />
          );
        })}
      <LoadingComponent isVisible={isLoading} text={'loading'} />
    </View>
  );
};

export default Gifts;

const styles = StyleSheet.create({
  container: { marginBottom: hp(20) },
});
