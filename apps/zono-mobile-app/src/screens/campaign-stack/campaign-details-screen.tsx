import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  ACTUAL_WIDTH,
  CampaignMenuModal,
  useGetCampaignDetailsApi,
  CampaignStackNavProps,
  ScreenWrapper,
  Divider,
  CampaignTabEnums,
  CampaignDetailsHeaderTabs,
  CampaignDetailsAnalytics,
  globalStyles,
  CampaignCustomersStats,
  SmartFilterRef,
  SmartFilter,
  CampaignAudienceView,
  CampaignProductView,
  useDownloadFile,
  ZONOAPPROUTES,
  TemplateComponentTypeEnum,
  TemplateTypeEnum,
} from '@zonofi/zono-app';
import {
  getWorkspaceId,
  MobileSiftScreen,
  useAppSelector,
  useGetIsUserPermitted,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  getCampaignDetailsData,
  dispatch,
  updateTemplateData,
  WhatsappTemplateData,
  updateTemplateCampaignType,
} from '@zonofi/seller-rtk-store';

const CAMPAIGN_FILTER_SCREEN = (): Record<
  CampaignTabEnums,
  MobileSiftScreen | undefined
> => ({
  [CampaignTabEnums.ANALYTICS]: undefined,
  [CampaignTabEnums.STATS]: MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS,
  [CampaignTabEnums.AUDIENCE]: undefined,
  [CampaignTabEnums.PRODUCTS]: MobileSiftScreen.CAMPAIGN_PRODUCTS,
});
const DOWNLOAD_FORMAT = 'xlsx';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, isMediaVisible = false } = route?.params ?? {};

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [activeTab, setActiveTab] = useState<CampaignTabEnums>(
    CampaignTabEnums.ANALYTICS
  );

  const filterRef = useRef<SmartFilterRef>(null);

  // Redux Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CAMPAIGN_CUSTOMERS_STATS)
  );
  const campaignData = useAppSelector(getCampaignDetailsData);
  const { template } = campaignData || {};
  // Permissions
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  // API Hooks
  const { headerText, subHeaderText, isCTWAEnabled } =
    useGetCampaignDetailsApi(campaignId);

  const { downloadFile, isLoading } = useDownloadFile({
    downloadFormat: DOWNLOAD_FORMAT,
    onClose: () => {},
    onSuccess: () => {},
    errorMessage: Strings.DOWNLOAD_FAILED,
  });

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
          dispatch(updateTemplateData(template as WhatsappTemplateData));
          const isTemplateCrousal = template?.components.some(
            (item) => item.type === TemplateComponentTypeEnum.carousel
          );

          const templateCampaignType = isTemplateCrousal
            ? TemplateTypeEnum.CAROUSAL
            : TemplateTypeEnum.ONE_FORM;

          dispatch(updateTemplateCampaignType(templateCampaignType));
          setMenuOptionsOpen(false);

          // @ts-ignore
          navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
            screen: ZONOAPPROUTES.CREATE_CAMPAIGN_VIA_TEMPLATE,
            params: { campaignId, isEdit: true },
          });
        },
      },
    ],
    [campaignId]
  );

  const tabs = useMemo(() => {
    return [
      {
        key: CampaignTabEnums.ANALYTICS,
        label: Strings.ANALYTICS,
        icon: <SVGS.CampaignGraph />,
        component: (
          <CampaignDetailsAnalytics
            isMediaVisible={isMediaVisible}
            campaignId={campaignId}
          />
        ),
      },
      {
        key: CampaignTabEnums.STATS,
        label: Strings.CUSTOMER_STATS,
        icon: <SVGS.CampaignReports />,
        component: <CampaignCustomersStats campaignId={campaignId} />,
      },
      ...(!isCTWAEnabled
        ? [
            {
              key: CampaignTabEnums.AUDIENCE,
              label: Strings.AUDIENCE,
              icon: <SVGS.CampaignCustomers />,
              component: <CampaignAudienceView campaignId={campaignId} />,
            },
          ]
        : []),
      {
        key: CampaignTabEnums.PRODUCTS,
        label: Strings.PRODUCTS,
        icon: <SVGS.CampaignProducts />,
        component: <CampaignProductView campaignId={campaignId} />,
      },
    ];
  }, [campaignId, isCTWAEnabled]);

  const renderTabContent = useMemo(() => {
    return tabs.find((tab) => tab.key === activeTab)?.component ?? null;
  }, [activeTab]);

  const filterScreen: MobileSiftScreen | undefined = useMemo(() => {
    const tab = tabs.find((t) => t.key === activeTab)?.key as CampaignTabEnums;
    const screen = CAMPAIGN_FILTER_SCREEN()[tab];
    return screen;
  }, [activeTab]);

  const onDowloadPress = () => {
    const campaignStatus =
      appliedFilters?.listFilter?.[ListFilterKeys.CampaignStatus] || [];

    downloadFile({
      filename: headerText,
      method: 'POST',
      url: `hub/reports/api/v2/campaign/download`,
      body: {
        sellerWorkspaceId: workspaceId,
        campaignId,
        filters: {
          ...(campaignStatus?.length > 0
            ? { campaignStatus: [campaignStatus[0]?.id] }
            : {}),
        },
      },
      isShare: true,
      shareTitle: Strings.CUSTOMER_STATS_ACTIVITY,
    });
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={headerText}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={
          campaignWritePermitted &&
          !isCTWAEnabled &&
          activeTab === CampaignTabEnums.ANALYTICS &&
          handleMenuToggle
        }
        truncateText={false}
        extraHeaderTextAction={isCTWAEnabled && <SVGS.FacebookIcon />}
        extraHeaderTextStyle={[globalStyles.flexRowAlCenter, globalStyles.gap2]}
      />
      <Divider
        style={{ backgroundColor: colors['lightTheme'].grey50Opacity }}
      />

      {/* header comp */}
      <CampaignDetailsHeaderTabs
        tabs={tabs}
        activeTab={activeTab}
        onTabPress={(tab) => {
          setActiveTab(tab);
          setShowSearchBar(false);
        }}
        onDownloadPress={onDowloadPress}
        onFilterPress={() => filterRef.current?.openFilterModal()}
        onSearchPress={() => setShowSearchBar((prev) => !prev)}
        showSearch={showSearchBar}
        downloadLoader={isLoading}
      />

      <View style={[globalStyles.flex1]}>{renderTabContent}</View>
      <SmartFilter ref={filterRef} screen={filterScreen as MobileSiftScreen} />

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </ScreenWrapper>
  );
};
