import React, { useCallback, useMemo, useState } from 'react';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  CampaignMenuModal,
  useCampaignDetails,
  CampaignStackNavProps,
  ScreenWrapper,
  Divider,
  Text,
  CampaignTabEnums,
  CampaignDetailsHeaderTabs,
  CampaignDetailsAnalytics,
} from '@zonofi/zono-app';
import {
  CampaignDetails,
  getCurrentChannel,
  getUserData,
  useAppSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, fromScreen = '' } = route?.params ?? {};
  const [activeTab, setActiveTab] = useState<CampaignTabEnums>(
    CampaignTabEnums.ANALYTICS
  );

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
  const {
    headerText,
    subHeaderText,
    data: campaignData,
  } = useCampaignDetails(campaignId);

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
    [campaignId]
  );

  const tabs = [
    {
      key: CampaignTabEnums.ANALYTICS,
      label: 'Analytics',
      icon: <SVGS.CampaignGraph />,
      component: (
        <CampaignDetailsAnalytics data={campaignData as CampaignDetails} />
      ),
    },
    {
      key: CampaignTabEnums.STATS,
      label: 'Customer Stats',
      icon: <SVGS.CampaignReports />,
      component: <Text>Customer Component</Text>,
    },
    {
      key: CampaignTabEnums.AUDIENCE,
      label: 'Audience',
      icon: <SVGS.CampaignCustomers />,
      component: <Text>Audience Component</Text>,
    },
    {
      key: CampaignTabEnums.PRODUCTS,
      label: 'Products',
      icon: <SVGS.CampaignProducts />,
      component: <Text>Products Component</Text>,
    },
  ];

  const renderTabContent = useMemo(() => {
    return tabs.find((tab) => tab.key === activeTab)?.component ?? null;
  }, [activeTab]);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={headerText}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={campaignWritePermitted && handleMenuToggle}
      />
      <Divider
        style={{ backgroundColor: colors['lightTheme'].grey50Opacity }}
      />

      {/* header comp */}
      <CampaignDetailsHeaderTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabPress={(tab) => setActiveTab(tab)}
        onSearchPress={() => {}}
        onDownloadPress={() => {}}
      />

      {renderTabContent}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
