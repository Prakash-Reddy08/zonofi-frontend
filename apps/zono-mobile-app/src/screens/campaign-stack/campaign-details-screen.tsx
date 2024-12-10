import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  TopHeader,
  UploadFile,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  GradientButton,
  CampaignInfoCard,
  CampaignMenuModal,
  useCreateCampaign,
  CampaignFunnelCard,
  CampaignStackNavProps,
  useGetIsUserPermitted,
  CampaignReturnOnInvest,
  CampaignFunnelDataState,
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

interface CampaignDataState {
  campaignName: string;
  description: string;
  publishedDate: string;
  createdDate: string;
  customerCount: number;
  productCount: number;
}

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, isUserPermitted = true } = route?.params ?? {};

  // Redux Selectors
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  // State Management
  const [campaignDetails, setCampaignDetails] = useState({
    data: null as CampaignDataState | null,
    funnelData: null as CampaignFunnelDataState | null,
    ROIData: {
      campaignBudget: 0,
      totalReturn: 0,
    } as ReturnOnInvestmentsDetails,
    mediafile: null as UploadFile | null,
    isLoading: true,
  });

  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);
  const [headerOptions, setHeaderOptions] = useState([
    { id: 0, title: 'Details', isSelected: true },
    { id: 1, title: 'Customers', isSelected: false },
    { id: 2, title: 'Products', isSelected: false },
  ]);
  const [selectedHeaderOption, setSelectedHeaderOption] = useState('');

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

  const {
    channel,
    onSendCampaign,
    showLockedCustomerMsg,
    allSendCampaignApiLoading,
  } = useCreateCampaign({
    campaignId: String(campaignId),
    isEdit: false,
  });

  const { isLockedCustomer } = channel || {};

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

  const handleGoBack = () => navigation.canGoBack() && navigation.goBack();

  const handleMenuToggle = () => setMenuOptionsOpen((prev) => !prev);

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

  const onHeaderOptionPress = (item: { id: number; title: string }) => {
    setSelectedHeaderOption(item.title);
    const updatedOptions = headerOptions.map((option) =>
      option.id === item.id
        ? { ...option, isSelected: true }
        : { ...option, isSelected: false }
    );
    setHeaderOptions(updatedOptions);
  };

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

      <View
        style={[
          globalStyles.pH16,
          globalStyles.pB12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.borderRd6,
            { backgroundColor: colors['lightTheme'].snowColor },
          ]}
        >
          {headerOptions.map((item, index) => {
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => onHeaderOptionPress(item)}
                style={[
                  globalStyles.pH30,
                  globalStyles.pV8,
                  item.isSelected && globalStyles.m3,
                  item.isSelected && globalStyles.borderRd6,
                  {
                    backgroundColor: item.isSelected
                      ? colors['lightTheme'].black
                      : undefined,
                  },
                ]}
                disabled={item.isSelected}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    {
                      color: item.isSelected
                        ? colors['lightTheme'].white
                        : colors['lightTheme'].ironGray,
                    },
                  ]}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {selectedHeaderOption === 'Details' ? (
        <>
          <ScrollView
            contentContainerStyle={[
              { flexGrow: 1 },
              globalStyles.pH16,
              globalStyles.pB100,
            ]}
            showsVerticalScrollIndicator={false}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mT16,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.PUBLISHED_CAMPAIGN}
            </Text>
            <CampaignInfoCard
              isLoading={campaignDetails.isLoading}
              mediafile={campaignDetails.mediafile}
              campaignData={campaignDetails.data}
            />

            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mT24,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.METRICS}
            </Text>
            <CampaignFunnelCard
              campaignFunnelData={
                campaignDetails.funnelData || {
                  customerCount: 0,
                  funnelMetrics: [],
                }
              }
              maxNumber={Math.max(
                ...(campaignDetails.funnelData?.funnelMetrics.map(
                  (item) => item.number
                ) || [0])
              )}
              isLoading={campaignDetails.isLoading}
            />
            <CampaignReturnOnInvest
              ROIData={campaignDetails.ROIData}
              isLoading={campaignDetails.isLoading}
            />
          </ScrollView>

          {campaignPublish && (
            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posBottom12,
                globalStyles.posLeft16,
                globalStyles.posRight16,
              ]}
            >
              <GradientButton
                onPress={
                  isLockedCustomer ? showLockedCustomerMsg : onSendCampaign
                }
                text={Strings.PUBLISH_CAMPAIGN}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
                disabled={false}
                isLoading={allSendCampaignApiLoading}
              />
            </View>
          )}
        </>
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
