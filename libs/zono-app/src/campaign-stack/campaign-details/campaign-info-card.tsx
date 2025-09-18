import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';
import { CampaignInfoData } from '../../types';

interface CampaignInfoCardProps {
  infoData: CampaignInfoData;
}

export const CampaignInfoCard: React.FC<CampaignInfoCardProps> = ({
  infoData,
}) => {
  const inforCardData = useMemo(
    () => [
      {
        key: 0,
        label: 'Audience Type',
        value: infoData.audienceType,
      },
      {
        key: 1,
        label: 'Assign To',
        value: infoData.assignTo,
      },
      {
        key: 2,
        label: 'Published Date',
        value: infoData.publishedDate,
      },
      {
        key: 3,
        label: 'Updated Date',
        value: infoData.updatedDate,
      },
    ],
    [infoData]
  );

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT16,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.CAMPAIGN_DETAILS}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {inforCardData.map((item) => (
          <View key={item.key} style={[globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {item.label}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
