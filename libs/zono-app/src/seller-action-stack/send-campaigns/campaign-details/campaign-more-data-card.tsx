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
}

export const CampaignMoreDataCard: React.FC<CampaignMoreDataCardInterface> = ({
  campaignMoreData,
  rowContainerStyle,
}) => {
  const renderRow = (data: CampaignMoreDataInterface[]) => (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.mB16,
        rowContainerStyle,
      ]}
    >
      {data.map(({ title, value }) => (
        <View style={[globalStyles.flex1]}>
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
      {/* Render Rows Items */}
      {renderRow(campaignMoreData?.slice(0, 2))}
      {renderRow(campaignMoreData?.slice(2, 4))}

      {/* Render Remaining Items */}
      {campaignMoreData?.slice(4).map((item) => (
        <View key={item.id} style={[globalStyles.mB16]}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {item?.title}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].secondaryTextBlack },
            ]}
          >
            {item?.value}
          </Text>
        </View>
      ))}
    </View>
  );
};
