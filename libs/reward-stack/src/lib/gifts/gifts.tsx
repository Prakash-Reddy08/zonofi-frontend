import { GradientText, LoadingComponent } from '@zonofi/design-system';
import {
  useGetRewardCatalogueQuery,
  useLazyGetRewardCatalogueQuery,
} from '@zonofi/store';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import GiftCard, { GiftCardVarients } from '../gift-card/gift-card';

/* eslint-disable-next-line */
export interface GiftsProps {}

// eslint-disable-next-line no-empty-pattern
export const Gifts: React.FC<GiftsProps> = ({}) => {
  const { data, isLoading } = useGetRewardCatalogueQuery();
  // const [data, setData] = useState(response.data);
  useEffect(() => {
    // if (response) {
    //   if (!response.isUninitialized) {
    //     if (!response.isLoading) {
    //       if (response.isSuccess && response.data) {
    //         // console.warn(response.data);
    //         setData(response.data);
    //       }
    //     }
    //   }
    // }
    console.warn(data);
  }, [data]);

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
    <View style={{ marginBottom: hp(15) }}>
      <GradientText text={'Unlock Special Gifts'} />
      {data?.items.map((item, index) => {
        return (
          <GiftCard
            item={item}
            key={index}
            variant={getVariant(item.template)}
          />
        );
      })}
      {/* <LoadingComponent isVisible={response.isLoading} text={'loading'} /> */}
    </View>
  );
};

export default Gifts;
