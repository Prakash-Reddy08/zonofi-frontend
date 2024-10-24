import { useEffect, useState } from 'react';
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
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
  useLazyGetCampaignByIdQuery,
} from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from '../../../navigation';

export const CreateNewCampaignScreen: React.FC<
  SellerActionStackNavProps<'CreateNewCampaignScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignByIdQuery();

  const channel = getCurrentChannel(store.getState());
  const useDetails = useAppSelector(getUserData);
  const { channelName } = channel || {};
  const { firstName } = useDetails || {};

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [inputs, setInputs] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    if (campaignId) {
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId: campaignId,
        customerId: channel?.customerId ?? '',
      });
    }
  }, [campaignId]);

  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data) {
      const { name, description } = campaignByIdResponse.data?.data;
      setInputs({
        title: name,
        description: description,
      });
    }
  }, [campaignByIdResponse]);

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

        {/* CAMPAIGN TYPE */}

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
