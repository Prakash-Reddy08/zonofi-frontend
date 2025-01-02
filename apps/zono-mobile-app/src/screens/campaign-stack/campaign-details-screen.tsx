import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import {
  SVGS,
  colors,
  Strings,
  TopHeader,
  UploadFile,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  SelectionTabs,
  CTWADetailData,
  CampaignMenuModal,
  CampaignDetailsView,
  CampaignCustomerView,
  CampaignProductsView,
  CampaignStackNavProps,
  useGetIsUserPermitted,
  CampaignFunnelDataState,
  CampaignDetailsDataState,
} from '@zonofi/zono-app';
import {
  dispatch,
  showToast,
  getUserData,
  ErrorVariants,
  useAppSelector,
  getWorkspaceId,
  ReturnOnInvestmentsDetails,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, isEmpty, startCase } from 'lodash';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  // Destructuring route params
  const { id: campaignId, fromScreen = '', metric = '' } = route?.params ?? {};

  // Redux Selectors
  const workspaceId: string = useAppSelector(getWorkspaceId) ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);
  const campaignWritePermitted = useGetIsUserPermitted(['campaign_write']);

  // State Management
  const [campaignDetails, setCampaignDetails] = useState({
    data: null as CampaignDetailsDataState | null,
    funnelData: null as CampaignFunnelDataState | null,
    ROIData: {
      campaignBudget: 0,
      totalReturn: 0,
    } as ReturnOnInvestmentsDetails,
    mediafile: null as UploadFile | null,
    isLoading: true,
    ctwaData: null as CTWADetailData | null,
  });

  const { workspaceRoles } = userData || {};
  const isAdmin = workspaceRoles?.[0] === 'adm';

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

  // API Query Hook
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  // Permission Check (memoized)
  const { campaignPublish, campaignWrite } = useMemo(() => {
    return {
      campaignPublish: campaignPublishPermitted,
      campaignWrite: campaignWritePermitted,
    };
  }, [campaignPublishPermitted, campaignWritePermitted]);

  // Fetch Campaign Details
  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 2) {
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  // Handle API Response
  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data?.data) {
      const {
        campaignName,
        description,
        source,
        publishedDate,
        createdDate,
        customerCount = 0,
        productCount = 0,
        campaignFunnel,
        returnOnInvestments,
        adId,
        postId,
        startDate,
        endDate,
        type,
      } = campaignByIdResponse.data?.data || {};

      setCampaignDetails({
        data: {
          campaignName,
          description,
          publishedDate,
          createdDate,
          customerCount,
          productCount,
          type,
        },
        funnelData: campaignFunnel
          ? {
              customerCount,
              funnelMetrics: [
                {
                  name: Strings.SENT,
                  number: campaignFunnel.MESSAGE_SENT?.number ?? 0,
                  icon: <SVGS.SmallTick />,
                },
                {
                  name: `${Strings.IMPRESSION}s`,
                  number: campaignFunnel.MESSAGE_SEEN?.number ?? 0,
                  icon: <SVGS.Impression />,
                },
                {
                  name: Strings.ENGAGED,
                  number: campaignFunnel.engagedCount?.number ?? 0,
                  icon: <SVGS.Engaged />,
                },
                {
                  name: Strings.ORDERED,
                  number: campaignFunnel.orderedCount?.number ?? 0,
                  icon: <SVGS.Ordered />,
                  islast: true,
                },
              ],
            }
          : null,
        ROIData: returnOnInvestments,
        mediafile: source ? { path: String(source), type: 'image/jpg' } : null,
        isLoading: false,
        ctwaData: {
          customersCount: customerCount,
          productsCount: productCount,
          campaignAdID: adId,
          postId,
          startDate,
          endDate,
        },
      });
    } else if (campaignByIdResponse.isError) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      setCampaignDetails((prev) => ({ ...prev, isLoading: false }));
    }
  }, [campaignByIdResponse]);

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

  console.log('parent -00--=-=-==-=-=<>>>>');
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
          campaignId={campaignId}
          selectedHeaderOptionId={selectedHeaderOptionId}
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
