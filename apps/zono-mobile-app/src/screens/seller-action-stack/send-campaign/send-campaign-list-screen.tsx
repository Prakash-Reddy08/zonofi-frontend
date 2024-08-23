import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { getCurrentChannel, store } from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';

export const SendCampaignListScreen: React.FC<
  SellerActionStackNavProps<'SendCampaignListScreen'>
> = ({ navigation, route }) => {
  const channel = getCurrentChannel(store.getState());
  const { channelName } = channel || {};

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
    </View>
  );
};
