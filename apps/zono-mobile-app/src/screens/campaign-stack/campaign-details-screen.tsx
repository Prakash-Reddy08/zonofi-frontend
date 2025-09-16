import React, { cloneElement, useCallback, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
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
  TouchableEvent,
  globalStyles,
  CampaignTabEnums,
  CampaignTabActions,
} from '@zonofi/zono-app';
import {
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
    [campaignId, fromScreen]
  );

  const tabs = [
    {
      key: CampaignTabEnums.ANALYTICS,
      label: 'Analytics',
      icon: <SVGS.CampaignGraph />,
      component: <Text>Analytics Component</Text>,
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

  const hiddenActions = useMemo<
    Partial<Record<CampaignTabEnums, CampaignTabActions[]>>
  >(
    () => ({
      [CampaignTabEnums.ANALYTICS]: ['search', 'download'],
    }),
    []
  );

  const isActionVisible = useCallback(
    (tab: CampaignTabEnums, action: CampaignTabActions) =>
      !hiddenActions[tab]?.includes(action),
    [hiddenActions]
  );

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
      <View
        style={[
          globalStyles.p12,
          globalStyles.flexRowAlCenter,
          globalStyles.gap8,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {isActionVisible(activeTab, 'search') && (
          <TouchableEvent onPress={() => {}}>
            <SVGS.SearchCircle />
          </TouchableEvent>
        )}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[globalStyles.gap8]}
        >
          {tabs.map((item) => {
            const { key, icon, label } = item;
            const isActive = activeTab === key;
            return (
              <TouchableEvent
                key={key}
                style={[
                  globalStyles.pH14,
                  globalStyles.pV8,
                  globalStyles.borderRd50,
                  globalStyles.borderWidth1,
                  globalStyles.flexRowAlCenter,
                  globalStyles.gap2,
                  {
                    borderColor: isActive
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].dimGray,
                    backgroundColor: isActive
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].white,
                  },
                ]}
                onPress={() => setActiveTab(key)}
              >
                {cloneElement(icon, {
                  fill: isActive
                    ? colors['lightTheme'].white
                    : colors['lightTheme'].jetBlack,
                })}
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    {
                      color: isActive
                        ? colors['lightTheme'].white
                        : colors['lightTheme'].dimGray,
                    },
                  ]}
                >
                  {label}
                </Text>
              </TouchableEvent>
            );
          })}
        </ScrollView>

        {isActionVisible(activeTab, 'download') && (
          <TouchableEvent onPress={() => {}}>
            <SVGS.DownloadCircle />
          </TouchableEvent>
        )}
      </View>
      {renderTabContent}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
