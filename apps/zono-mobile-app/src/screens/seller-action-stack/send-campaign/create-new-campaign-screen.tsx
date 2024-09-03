import { useState } from 'react';
import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  GradientButton,
  CreateCampaignDetails,
  CreateCompaignProducts,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getUserData,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation }) => {
  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const { channelName } = channel || {};
  const { firstName } = useDetails || {};

  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });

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
        headerText={Strings.CREATE_CAMPAIGN}
        onGoBack={handleGoBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />
      <View style={[globalStyles.p16]}>
        {/* CAMPAIGN_DETAILS */}
        <CreateCampaignDetails
          userName={firstName}
          inputs={inputs}
          setInputs={setInputs}
          onUploadImage={() => {}}
        />

        {/* PRODUCTS IN CAMPAIGN */}
        <CreateCompaignProducts onAddProducts={() => {}} />
      </View>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={Strings.CREATE_CAMPAIGN}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={true}
          isLoading={false}
        />
      </View>
    </View>
  );
};
