import React from 'react';
import { ScrollView } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { NewProductCard } from './new-product-card';
import { Product } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { Skeleton } from '@rneui/themed';

interface NewProductsWidgetProps {
  data: Product[];
  isLoading: boolean;
  isShowProducts: boolean;
}

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.8;

export const NewProductsWidget: React.FC<NewProductsWidgetProps> = ({
  data,
  isLoading,
  isShowProducts,
}) => {
  if (!isShowProducts) return null;
  return (
    <ScrollView
      horizontal
      style={[globalStyles.pH12]}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 12, paddingRight: 25 }}
    >
      {isLoading
        ? Array(5)
            .fill(0)
            .map((_, index) => (
              <Skeleton
                key={index}
                width={IMAGE_DIMENTION * 0.4}
                height={IMAGE_DIMENTION * 0.5}
                style={[
                  globalStyles.borderRd16,
                  {
                    backgroundColor: colors['lightTheme'].grey25Opacity,
                  },
                ]}
                skeletonStyle={{
                  backgroundColor: colors['lightTheme'].grey50Opacity,
                }}
              />
            ))
        : data?.map((product, index) => (
            <NewProductCard key={index} product={product} />
          ))}
    </ScrollView>
  );
};
