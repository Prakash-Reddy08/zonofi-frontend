import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { GradientButton } from '../../common';
import { Strings } from '../../constants';

interface CampaignButtonGroupProps {
  isNewCampaign: boolean;
  onCreateNewCampaign: () => void;
  onUpdateCampaign: () => void;
  onSendCampaign: () => void;
  disabled?: boolean;
  sendCampaignLoader: boolean;
  updateCampaignLoader: boolean;
}

export const CampaignButtonGroup: React.FC<CampaignButtonGroupProps> = ({
  isNewCampaign,
  onCreateNewCampaign,
  onUpdateCampaign,
  onSendCampaign,
  disabled = false,
  sendCampaignLoader = false,
  updateCampaignLoader = false,
}) => (
  <View
    style={[
      globalStyles.posAbsolute,
      globalStyles.posBottom12,
      globalStyles.posLeft16,
      globalStyles.posRight16,
      isNewCampaign ? {} : globalStyles.flexRowAlCenterJcSpaceBetn,
    ]}
  >
    {isNewCampaign ? (
      <GradientButton
        onPress={onCreateNewCampaign}
        text={Strings.CREATE_SEND_CAMPAIGN}
        gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
        disabled={disabled}
        isLoading={sendCampaignLoader}
      />
    ) : (
      <>
        <GradientButton
          onPress={onUpdateCampaign}
          text={Strings.SAVE_CAMPAIGN}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          isLoading={updateCampaignLoader}
          containerStyle={[
            globalStyles.borderRd12,
            globalStyles.pV16,
            { paddingHorizontal: 34 },
          ]}
          loaderStyle={[{ paddingHorizontal: 49 }]}
        />
        <GradientButton
          onPress={onSendCampaign}
          text={Strings.SEND_CAMPAIGN}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          isLoading={sendCampaignLoader}
          containerStyle={[
            globalStyles.borderRd12,
            globalStyles.pV16,
            { paddingHorizontal: 34 },
          ]}
          loaderStyle={[{ paddingHorizontal: 49.5 }]}
        />
      </>
    )}
  </View>
);
