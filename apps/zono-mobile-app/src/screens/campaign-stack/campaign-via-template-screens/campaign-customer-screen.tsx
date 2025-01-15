import React from 'react';
import { View } from 'react-native';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CampaignStackNavProps,
  HeaderWithSteps,
  Strings,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';

export const CampaignCustomerScreen: React.FC<
  CampaignStackNavProps<'CampaignCustomerScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);
  // const selectedProductIds = useAppSelector(getSelectedIds);
  const subHeaderText = useGetHeaderText().subHeaderText;

  const { channelName } = channel || {};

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
        currentStep={4}
        onGoBack={onGoBack}
        subHeaderText={
          channelName ? `${Strings.THREADS} / ${channelName}` : subHeaderText
        }
      />
    </View>
  );
};
