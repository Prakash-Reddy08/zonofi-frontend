import React from 'react';
import { View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CampaignCustomerLoaderInterface {
  containerStyle?: ViewStyle;
  length?: number; 
}

export const CampaignCustomerLoader: React.FC<
  CampaignCustomerLoaderInterface
> = ({ containerStyle = {}, length = 8 }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const renderShimmer = (
    height: number,
    width: number,
    additionalStyles: ({ marginTop: number } | { borderRadius: number })[]
  ) => (
    <ShimmerView
      height={ACTUAL_HEIGHT * height}
      width={ACTUAL_WIDTH * width}
      visible={false}
      shimmerStyle={additionalStyles}
    />
  );

  return (
    <View
      style={[
        containerStyle,
        globalStyles.borderRdBottom12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.pH16, globalStyles.pB16]}>
        {Array.from({ length }).map((_, index) => (
          <View
            key={index}
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mV4]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              {renderShimmer(0.05, 0.11, [
                globalStyles.borderRd100,
                globalStyles.mT10,
              ])}

              <View
                style={[
                  globalStyles.mL16,
                  globalStyles.justifyContentCenter,
                  globalStyles.mT12,
                ]}
              >
                {renderShimmer(0.012, 0.35, [globalStyles.borderRd8])}
                {renderShimmer(0.012, 0.2, [
                  globalStyles.borderRd8,
                  globalStyles.mT4,
                ])}
              </View>
            </View>

            <View style={[globalStyles.mT14]}>
              {renderShimmer(0.025, 0.18, [globalStyles.borderRd8])}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};
