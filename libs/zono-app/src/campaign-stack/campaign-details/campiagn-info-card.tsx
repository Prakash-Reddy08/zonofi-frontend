import React from 'react';
import { View, ViewStyle } from 'react-native';
import { SVGS } from '../../assets';
import { Text } from '../../common';
import { MediaFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { DocumentView } from '../../seller-action-stack';
import { Strings } from '../../locales';

interface CampaignInfoCardProps {
  isLoading: boolean;
  mediafile: MediaFile | null;
  campaignData: {
    campaignName: string;
    publishedDate: string;
    customerCount: number;
    productCount: number;
  } | null;
}

export const CampaignInfoCard: React.FC<CampaignInfoCardProps> = ({
  isLoading,
  mediafile,
  campaignData,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const shimmerData = [
    { width: ACTUAL_WIDTH * 0.8, height: ACTUAL_HEIGHT * 0.04 },
    { width: ACTUAL_WIDTH * 0.8, height: ACTUAL_HEIGHT * 0.07 },
    { width: ACTUAL_WIDTH * 0.35, height: ACTUAL_HEIGHT * 0.022 },
  ];

  const renderShimmerPlaceholder = (
    height: number,
    width: number,
    shimmerStyle: ViewStyle,
  ) => (
    <ShimmerView
      height={height}
      width={width}
      visible={false}
      shimmerStyle={shimmerStyle}
    />
  );

  return (
    <View
      style={[
        globalStyles.p12,
        globalStyles.borderRd12,
        globalStyles.shadowEffect,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {isLoading ? (
        renderShimmerPlaceholder(ACTUAL_HEIGHT * 0.192, ACTUAL_WIDTH * 0.858, {
          ...globalStyles.mR6,
          ...globalStyles.borderRd12,
        })
      ) : mediafile ? (
        <DocumentView
          item={mediafile}
          needViewComponent={false}
          imageWidth={ACTUAL_WIDTH * 0.858}
          imageHeight={ACTUAL_HEIGHT * 0.192}
          resizeMode="cover"
          needCross={false}
        />
      ) : (
        <View
          style={[
            globalStyles.pH12,
            globalStyles.borderRd12,
            globalStyles.borderWidth1plus,
            globalStyles.alCentJcCenter,
            globalStyles.pV44,
            {
              borderColor: colors['lightTheme'].ashGray,
              backgroundColor: colors['lightTheme'].lightGray,
            },
          ]}
        >
          <SVGS.Photos
            //@ts-ignore
            width={80}
            height={80}
          />
        </View>
      )}

      <View style={[globalStyles.pH8, globalStyles.mT12]}>
        {isLoading ? (
          shimmerData.map((item, index) =>
            renderShimmerPlaceholder(item.height, item.width, {
              ...globalStyles.mV4,
              ...globalStyles.borderRd6,
            }),
          )
        ) : (
          <>
            <View
              style={[
                globalStyles.alignSelfFlexStart,
                globalStyles.pH4,
                globalStyles.pV2,
                globalStyles.mB6,
                globalStyles.borderRd4,
                {
                  backgroundColor: campaignData?.publishedDate
                    ? colors['lightTheme'].honeyDew
                    : colors['lightTheme'].lightCream,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: campaignData?.publishedDate
                      ? colors['lightTheme'].checkGreen
                      : colors['lightTheme'].goldenYellow,
                  },
                ]}
              >
                {campaignData?.publishedDate
                  ? Strings.PUBLISHED
                  : Strings.NOT_PUBLISHED}
              </Text>
            </View>

            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                globalStyles.mB6,
                { color: colors['lightTheme'].black, lineHeight: 20 },
              ]}
            >
              {campaignData?.campaignName}
            </Text>

            {/* <ExpandedCampaignDescription
              description={campaignData?.description || ''}
              textStyle={{
                ...globalStyles.ttHovesRegular14,
                color: colors['lightTheme'].textSecondary,
                lineHeight: 20,
              }}
              readTextStyle={{
                ...globalStyles.ttHovesMedium14,
                color: colors['lightTheme'].brandiesBlue,
              }}
            /> */}

            <Text
              style={[
                globalStyles.ttHovesRegular14,
                globalStyles.mT6,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {`${
                (campaignData?.customerCount ?? 0) > 9
                  ? campaignData?.customerCount
                  : `0${campaignData?.customerCount ?? 0}`
              } ${Strings.CUSTOMERS} • ${
                (campaignData?.productCount ?? 0) > 9
                  ? campaignData?.productCount
                  : `0${campaignData?.productCount ?? 0}`
              } ${Strings.PRODUCTS}`}
            </Text>
          </>
        )}
      </View>
    </View>
  );
};
