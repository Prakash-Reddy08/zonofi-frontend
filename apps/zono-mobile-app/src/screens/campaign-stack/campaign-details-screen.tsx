import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  SelectionTabs,
  CampaignMenuModal,
  useCampaignDetails,
  useCampaignProduct,
  CampaignDetailsView,
  CampaignCustomerView,
  CampaignProductsView,
  CampaignStackNavProps,
  useGetIsUserPermitted,
} from '@zonofi/zono-app';
import { getUserData, useAppSelector } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, isEmpty, startCase } from 'lodash';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  // Destructuring route params
  const { id: campaignId, fromScreen = '', metric = '' } = route?.params ?? {};

  // Redux Selectors
  const userData = useAppSelector(getUserData);
  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';

  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [headerSelectionTab, setHeaderOptions] = useState([
    { id: 0, title: Strings.CUSTOMERS, isSelected: false },
    { id: 1, title: Strings.PRODUCTS, isSelected: false },
    {
      id: 2,
      title: Strings.DETAILS,
      isSelected: true,
    },
  ]);
  const [selectedHeaderOptionId, setSelectedHeaderOptionId] = useState(2);

  useEffect(() => {
    if (!isEmpty(metric)) {
      setSelectedHeaderOptionId(0);
      const updatedOptions = headerSelectionTab.map((option) =>
        option.id === 0
          ? { ...option, isSelected: true }
          : { ...option, isSelected: false }
      );
      setHeaderOptions(updatedOptions);
    }
  }, [metric]);

  const { campaignDetails } = useCampaignDetails(
    campaignId,
    selectedHeaderOptionId
  );

  const {
    productVariantsData,
    pageNo,
    config,
    handleEndReached,
    productCount,
  } = useCampaignProduct(campaignId, selectedHeaderOptionId);

  // Permission Check (memoized)
  const { campaignPublish, campaignWrite } = useMemo(() => {
    return {
      campaignPublish: campaignPublishPermitted,
      campaignWrite: campaignWritePermitted,
    };
  }, [campaignPublishPermitted, campaignWritePermitted]);

  // Menu Options Data (memoized)
  const menuOptionsData = useMemo(
    () => [
      {
        text: Strings.EDIT,
        icon: <SVGS.EditBlack />,
        onPress: () => {
          setMenuOptionsOpen(false);
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN,
            params: { id: campaignId },
          });
        },
      },
    ],
    [campaignId, navigation]
  );

  // Header Selection Tab Handler
  const onHeaderSelectionTabPress = (item: { id: number }) => {
    setSelectedHeaderOptionId(item.id);
    const updatedOptions = headerSelectionTab.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setHeaderOptions(updatedOptions);
  };

  // Navigation Handlers
  const handleGoBack = () => {
    if (fromScreen === ZONOAPPROUTES.CAMPAIGN_STATUS_SCREEN) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.HOME_SCREEN,
      });
    } else {
      navigation.canGoBack() && navigation.goBack();
    }
  };
  const handleMenuToggle = () => setMenuOptionsOpen((prev) => !prev);

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CAMPAIGN_DETAILS))}
        onGoBack={handleGoBack}
        subHeaderText={
          campaignDetails?.isLoading
            ? '....'
            : moment(campaignDetails.data?.createdDate).format(
                'MMMM D, YYYY h:mm A'
              )
        }
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={
          selectedHeaderOptionId === 2 && campaignWrite && handleMenuToggle
        }
      />

      <SelectionTabs
        selectionTabs={headerSelectionTab}
        onSelectedTabPress={onHeaderSelectionTabPress}
      />

      {selectedHeaderOptionId === 0 ? (
        <CampaignCustomerView
          campaignId={campaignId}
          selectedHeaderOptionId={selectedHeaderOptionId}
          isPublished={!isEmpty(campaignDetails?.data?.publishedDate)}
          totalCustomer={campaignDetails?.data?.customerCount}
          metricValue={metric}
        />
      ) : selectedHeaderOptionId === 1 ? (
        <CampaignProductsView
          productVariantsData={productVariantsData}
          pageNo={pageNo}
          productCount={productCount}
          isLoading={config?.loading}
          isPaging={config?.paginatedLoading}
          handleEndReached={handleEndReached}
        />
      ) : (
        <CampaignDetailsView
          campaignId={campaignId}
          campaignPublish={campaignPublish}
          campaignDetails={campaignDetails}
          isAdmin={isAdmin}
          fromScreen={fromScreen}
        />
      )}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </View>
  );
};
