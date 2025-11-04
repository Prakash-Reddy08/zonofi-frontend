import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CampaignStackNavProps,
  colors,
  Divider,
  ScreenWrapper,
  TopHeader,
} from '@zonofi/zono-app';

export const CampaignEditScreen: React.FC<
  CampaignStackNavProps<'CampaignEditScreen'>
> = ({ navigation, route }) => {
  const { campaignId } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName = '-' } = channel || {};
  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={'Edit Campaign'}
        onGoBack={handleGoBack}
        subHeaderText={channelName}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <Divider
        style={{ backgroundColor: colors['lightTheme'].grey50Opacity }}
      />
    </ScreenWrapper>
  );
};
