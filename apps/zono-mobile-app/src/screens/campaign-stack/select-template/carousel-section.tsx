import { FlashList } from '@shopify/flash-list/src';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, View } from 'react-native';
import { colors, globalStyles, PNGS } from '@zonofi/zono-app';
import { Text } from 'react-native';
import { getFormattedAmount } from '@zonofi/common';

interface CarouselSectionProps {
  cards: { components: TemplateComponent[] }[];
}
const IMAGE_WIDTH = 98;
const IMAGE_HEIGHT = 74;
export const CarouselSection: React.FC<CarouselSectionProps> = ({ cards }) => {
  const renderItem = ({
    item,
  }: {
    item: { components: TemplateComponent[] };
  }) => {
    return (
      <View
        style={[
          {
            borderWidth: 0.5,
            borderColor: colors['lightTheme'].snowColor,
            backgroundColor: colors['lightTheme'].white,
          },
          globalStyles.borderRd8,
          globalStyles.p4,
        ]}
      >
        <Image
          source={PNGS.EmptyCard}
          height={IMAGE_HEIGHT}
          width={IMAGE_WIDTH}
          resizeMode={'cover'}
          style={[globalStyles.borderRd5]}
        />
        <View
          style={[
            globalStyles.pT8,
            globalStyles.pB4,
            globalStyles.pH4,
            globalStyles.gap2,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {item?.text || 'Product Name'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {getFormattedAmount(0)}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <FlashList
      horizontal
      data={cards}
      contentContainerStyle={{
        paddingHorizontal: 4,
        paddingVertical: 4,
      }}
      estimatedItemSize={5}
      renderItem={renderItem}
      showsHorizontalScrollIndicator={false}
    />
  );
};
