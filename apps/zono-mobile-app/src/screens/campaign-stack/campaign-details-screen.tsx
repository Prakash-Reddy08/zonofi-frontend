import React, { useCallback, useMemo, useState } from 'react';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  CampaignMenuModal,
  useCampaignDetails,
  CampaignStackNavProps,
  ScreenWrapper,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  getUserData,
  useAppSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, fromScreen = '' } = route?.params ?? {};

  // Redux Selectors
  const channel = useAppSelector(getCurrentChannel);
  const { isLockedCustomer } = channel || {};

  const userData = useAppSelector(getUserData);
  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';

  // Permissions
  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);

  // API Hooks
  const { fetchCampaignByIdApiCall } = useCampaignDetails(campaignId);

  // Handlers
  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const handleMenuToggle = useCallback(() => {
    setMenuOptionsOpen((prev) => !prev);
  }, []);

  const menuOptionsData = useMemo(
    () => [
      {
        text: Strings.EDIT,
        icon: <SVGS.EditBlack />,
        onPress: () => {
          setMenuOptionsOpen(false);
        },
      },
    ],
    [campaignId, fromScreen]
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CAMPAIGN_DETAILS))}
        onGoBack={handleGoBack}
        subHeaderText={'....'}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={campaignWritePermitted && handleMenuToggle}
      />

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
