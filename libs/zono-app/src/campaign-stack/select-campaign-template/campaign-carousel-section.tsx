import { FlashList } from '@shopify/flash-list/src';
import { TemplateComponent } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';
import { Text } from 'react-native';
import { getFormattedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../../styles';
import { PNGS } from '../../assets';
import { Strings } from '../../constants';

interface CampaignCarouselSectionProps {
  cards: { components: TemplateComponent[] }[];
}
const IMAGE_WIDTH = 98;
const IMAGE_HEIGHT = 74;
export const CampaignCarouselSection: React.FC<
  CampaignCarouselSectionProps
> = ({ cards }) => {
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
          source={PNGS.EmptyCard as ImageSourcePropType}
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
            {Strings.PRODUCT_NAME}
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
