import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_WIDTH } from '../../../constants';
import { GradientButton, Text } from '../../../common';
import { Strings } from '../../../locales';
interface CampaignListEmptyComponentProps {
  onCreateCampaign: () => void;
  campaignWrite?: boolean;
}

export const CampaignListEmptyComponent: React.FC<
  CampaignListEmptyComponentProps
> = ({ onCreateCampaign = () => {}, campaignWrite = true }) => {
  return (
    <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mB12,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.NO_CAMPAIGN}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mB24,
          globalStyles.textAlignCenter,
          {
            color: colors['lightTheme'].darkGrey,
            maxWidth: ACTUAL_WIDTH * 0.75,
          },
        ]}
      >
        {Strings.NO_CAMPAIGN_SUB}
      </Text>

      {campaignWrite && (
        <View>
          <GradientButton
            onPress={onCreateCampaign}
            text={Strings.CREATE_CAMPAIGN}
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient,
            )}
            disabled={false}
            isLoading={false}
            containerStyle={[
              globalStyles.pH28,
              globalStyles.alignItemsCenter,
              globalStyles.borderRd10,
              globalStyles.pV14,
            ]}
          />
        </View>
      )}
    </View>
  );
};
