import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CFAWithMOQ,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  isShowLoader: boolean;
}
export const CfaPreviewSection: React.FC<Props> = ({ isShowLoader }) => {
  const { selectedCfaWithMOQ } = useAddProductContext();

  return (
    <View style={[globalStyles.gap16]}>
      <Text
        style={[
          globalStyles.pH16,
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
            letterSpacing: 1.2,
          },
        ]}
      >
        {Strings.CFAS}
      </Text>
      <View
        style={[
          globalStyles.borderRd12,
          globalStyles.gap16,
          globalStyles.pV24,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        {isShowLoader
          ? Array(3)
              .fill(0)
              .map((_, index) => (
                <React.Fragment key={index}>
                  <CfaWithMOQCard key={index} isShowLoader={true} />
                  {index + 1 !== 3 && (
                    <Divider key={index} style={globalStyles.divider} />
                  )}
                </React.Fragment>
              ))
          : selectedCfaWithMOQ.map((item, index) => (
              <React.Fragment key={index}>
                <CfaWithMOQCard key={index} item={item} />
                {index + 1 !== selectedCfaWithMOQ.length && (
                  <Divider key={index} style={globalStyles.divider} />
                )}
              </React.Fragment>
            ))}
      </View>
    </View>
  );
};

const CfaWithMOQCard: React.FC<{
  item?: CFAWithMOQ;
  isShowLoader?: boolean;
}> = ({ item, isShowLoader = false }) => {
  return (
    <View
      style={[
        globalStyles.gap10,
        globalStyles.pH16,
        {
          borderBottomColor: colors['lightTheme'].chineseWhite,
        },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <SVGS.CFASLocation />
        <ShimmerView
          shimmerStyle={[globalStyles.mL16, globalStyles.borderRd6]}
          height={ACTUAL_HEIGHT * 0.02}
          width={ACTUAL_WIDTH * 0.4}
          visible={!isShowLoader}
        >
          <Text
            style={[
              globalStyles.pH16,
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {item?.name}
          </Text>
        </ShimmerView>
      </View>
      <ShimmerView
        shimmerStyle={[globalStyles.mL32, globalStyles.borderRd6]}
        height={ACTUAL_HEIGHT * 0.02}
        width={ACTUAL_WIDTH * 0.2}
        visible={!isShowLoader}
      >
        <View
          style={[
            globalStyles.pH32,
            globalStyles.flexWrap,
            globalStyles.flexRow,
            globalStyles.gap4,
          ]}
        >
          <Text
            style={[
              globalStyles.borderRd6,
              globalStyles.pH8,
              globalStyles.pV6,
              globalStyles.ttHovesDemiBold10,
              {
                backgroundColor: colors['lightTheme'].cloudedPearl,
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {`MOQ: ${item?.moq}`}
          </Text>
        </View>
      </ShimmerView>
    </View>
  );
};
