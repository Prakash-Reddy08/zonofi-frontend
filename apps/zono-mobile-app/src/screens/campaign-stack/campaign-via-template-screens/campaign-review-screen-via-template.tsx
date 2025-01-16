import { View } from 'react-native';
import {
  Text,
  colors,
  Strings,
  globalStyles,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
} from '@zonofi/zono-app';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;

  const onGoBack = () => {
    navigation.goBack();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={channelName ? 4 : 5}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
      <View style={[globalStyles.pH16, globalStyles.pT14, globalStyles.pB100]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.CAMPAIGN_DETAILS}
        </Text>

        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.lineHeight14,
            globalStyles.mT8,
            globalStyles.mB12,
            { color: colors['lightTheme'].darkGrey },
          ]}
        >
          {`${Strings.ACCEPTED_FILE} ${Strings.ADD_TEXT_IN_PLACEHOLDER}`}
        </Text>


      </View>
    </View>
  );
};
