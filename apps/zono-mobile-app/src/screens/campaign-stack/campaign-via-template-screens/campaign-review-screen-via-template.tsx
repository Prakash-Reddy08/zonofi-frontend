import React from 'react';
import {
  colors,
  Strings,
  globalStyles,
  HeaderWithSteps,
  useGetHeaderText,
  CampaignStackNavProps,
  ScreenWrapper,
  CampaignAllScheduleSection,
} from '@zonofi/zono-app';
import { useAppSelector, getCurrentChannel } from '@zonofi/seller-rtk-store';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const CampaignReviewScreenViaTemplate: React.FC<
  CampaignStackNavProps<'CampaignReviewScreenViaTemplate'>
> = ({ navigation, route }) => {
  const { campaignId = '' } = route?.params ?? {};
  const channel = useAppSelector(getCurrentChannel);
  const { channelName = '-' } = channel || {};
  const subHeaderText = useGetHeaderText().subHeaderText;
  const onGoBack = () => navigation.goBack();

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
    >
      {/* Header */}
      <HeaderWithSteps
        headerText={Strings.CREATE_CAMPAIGN}
        currentStep={channelName ? 4 : 5}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />

      {/* Content */}
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.p16,
          globalStyles.gap12,
          globalStyles.pB80,
        ]}
        scrollEnabled
        keyboardShouldPersistTaps={'handled'}
      >
        <CampaignAllScheduleSection campaignId={campaignId} />
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};
