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
  CampaignMenuModal,
  CampaignDetailsView,
  CampaignStackNavProps,
  useGetIsUserPermitted,
  CampaignFunnelDataState,
  CampaignDetailsDataState,
  SelectionTabs,
} from '@zonofi/zono-app';
import {
  dispatch,
  showToast,
  ErrorVariants,
  useAppSelector,
  getWorkspaceId,
  ReturnOnInvestmentsDetails,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, startCase } from 'lodash';

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, isUserPermitted = true } = route?.params ?? {};

  // Redux Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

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
  });

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [headerSelectionTab, setHeaderOptions] = useState([
    { id: 0, title: 'Details', isSelected: true },
    { id: 1, title: 'Customers', isSelected: false },
    { id: 2, title: 'Products', isSelected: false },
  ]);
  const [selectedHeaderOption, setSelectedHeaderOption] = useState('Details');

  // API Query Hook
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  // Permission Check (memoized)
  const { campaignPublish, campaignWrite } = useMemo(() => {
    if (!isUserPermitted)
      return { campaignPublish: false, campaignWrite: false };

    return {
      campaignPublish: useGetIsUserPermitted(['campaign_publish']),
      campaignWrite: useGetIsUserPermitted(['campaign_write']),
    };
  }, [isUserPermitted]);

  // Fetch Campaign Details
  useEffect(() => {
    if (campaignId) {
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId,
      });
    }
  }, [campaignId]);

  // Handle API Response
  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data?.data) {
      const {
        campaignName,
        description,
        source,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
        campaignFunnel,
        returnOnInvestments,
      } = campaignByIdResponse.data.data;

      setCampaignDetails({
        data: {
          campaignName,
          description,
          publishedDate,
          createdDate,
          customerCount,
          productCount,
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
                  name: Strings.IMPRESSION,
                  number: campaignFunnel.MESSAGE_SEEN?.number ?? 0,
                  icon: <SVGS.Impression />,
                },
                {
                  name: Strings.ENGAGED,
                  number: campaignFunnel.engagedCount?.number ?? 0,
                  icon: <SVGS.Engaged />,
                },
                {
                  name: Strings.ORDER,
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
  }, [campaignByIdResponse, dispatch]);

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

  const onHeaderSelectionTabPress = (item: { id: number; title: string }) => {
    setSelectedHeaderOption(item.title);
    const updatedOptions = headerSelectionTab.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setHeaderOptions(updatedOptions);
  };

  const handleGoBack = () => navigation.canGoBack() && navigation.goBack();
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
          campaignDetails.isLoading
            ? '....'
            : moment(campaignDetails.data?.createdDate).format(
                'MMMM D, YYYY h:mm A'
              )
        }
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={campaignWrite && handleMenuToggle}
      />

      <SelectionTabs
        selectionTabs={headerSelectionTab}
        onSelectedTabPress={onHeaderSelectionTabPress}
      />

      {selectedHeaderOption === 'Details' ? (
        <CampaignDetailsView
          campaignId={campaignId}
          campaignPublish={campaignPublish}
          campaignDetails={campaignDetails}
        />
      ) : (
        <></>
      )}

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={handleMenuToggle}
        menuOptionsData={menuOptionsData}
      />
    </View>
  );
};
