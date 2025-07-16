import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CampaignMoreDataInterface {
  id: number;
  title: string;
  value: string | number;
}

interface CampaignMoreDataCardInterface {
  campaignMoreData: CampaignMoreDataInterface[];
  rowContainerStyle?: ViewStyle;
  isRowFormat?: boolean;
  isLoading?: boolean;
}

export const CampaignMoreDataCard: React.FC<CampaignMoreDataCardInterface> = ({
  campaignMoreData,
  rowContainerStyle,
  isRowFormat = true,
  isLoading = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const renderRow = (data: CampaignMoreDataInterface[]) => (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.mB16,
        rowContainerStyle,
      ]}
    >
      {data.map(({ id, title, value }) => (
        <View key={id} style={[globalStyles.flex1]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {title}
          </Text>
          <ShimmerView
            visible={!isLoading}
            height={ACTUAL_HEIGHT * 0.022}
            width={ACTUAL_WIDTH * 0.3}
            style={[globalStyles.borderRd4, globalStyles.mT2]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryTextBlack },
              ]}
            >
              {value}
            </Text>
          </ShimmerView>
        </View>
      ))}
    </View>
  );

  const renderList = (data: CampaignMoreDataInterface[]) => (
    <View>
      {data.map(({ title, value, id }) => (
        <View key={id} style={[globalStyles.mB16]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {title}
          </Text>
          <ShimmerView
            visible={!isLoading}
            height={ACTUAL_HEIGHT * 0.022}
            width={ACTUAL_WIDTH * 0.45}
            style={[globalStyles.borderRd4, globalStyles.mT2]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryTextBlack },
              ]}
            >
              {value}
            </Text>
          </ShimmerView>
        </View>
      ))}
    </View>
  );

  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pT16,
        globalStyles.mB12,
        globalStyles.borderRd12,
        globalStyles.shadowEffect,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {isRowFormat
        ? [
            renderRow(campaignMoreData.slice(0, 2)),
            renderRow(campaignMoreData.slice(2, 4)),
            renderList(campaignMoreData.slice(4)),
          ]
        : renderList(campaignMoreData)}
    </View>
  );
};
