import React from 'react';
import { View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { Text } from '../../../common';

interface CampaignMoreDataInterface {
  id: number;
  title: string;
  value: string | number;
}

interface CampaignMoreDataCardInterface {
  campaignMoreData: CampaignMoreDataInterface[];
  rowContainerStyle?: ViewStyle;
  isRowFormat?: boolean;
}

export const CampaignMoreDataCard: React.FC<CampaignMoreDataCardInterface> = ({
  campaignMoreData,
  rowContainerStyle,
  isRowFormat = true,
}) => {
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
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {value}
          </Text>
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
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {value}
          </Text>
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
        { backgroundColor: colors['lightTheme'].white, elevation: 2 },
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
