import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { PNGS } from '../assets';
import { Text } from '../common';

interface CreateCampaignCardProps {
  onCreateCampaignPress: () => void;
}
const IMAGE_SIZE = 136;
export const CreateCampaignCard: React.FC<CreateCampaignCardProps> = ({
  onCreateCampaignPress,
}) => {
  return (
    <View
      style={[
        globalStyles.pV12,
        globalStyles.pL20,
        globalStyles.pR12,
        globalStyles.mH16,
        globalStyles.borderRd12,
        globalStyles.flexRowJcSpaceBetn,
        { backgroundColor: colors.lightTheme.white },
      ]}
    >
      <View style={[globalStyles.mT10]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors.lightTheme.black },
          ]}
        >
          {Strings.LAUNCH_YOUR_CAMPIAGN}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors.lightTheme.black, lineHeight: 20 },
          ]}
        >
          {Strings.CREATE_TRACK_CAMPAIGN}
        </Text>

        <TouchableOpacity
          onPress={onCreateCampaignPress}
          activeOpacity={0.7}
          style={[
            globalStyles.pH12,
            globalStyles.pV8,
            globalStyles.borderRd20,
            globalStyles.mT20,
            {
              maxWidth: ACTUAL_WIDTH * 0.34,
              backgroundColor: colors.lightTheme.black,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors.lightTheme.white },
            ]}
          >
            {Strings.CREATE_CAMPAIGN}
          </Text>
        </TouchableOpacity>
      </View>

      <Image
        //@ts-ignore
        source={PNGS.CampaignAnnouncement}
        style={{ width: IMAGE_SIZE, height: IMAGE_SIZE }}
      />
    </View>
  );
};
