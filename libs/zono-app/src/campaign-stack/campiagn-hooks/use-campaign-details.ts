import { useEffect, useState } from 'react';
import {
  dispatch,
  showToast,
  getWorkspaceId,
  useAppSelector,
  ReturnOnInvestmentsDetails,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import {
  UploadFile,
  CTWADetailData,
  CampaignFunnelDataState,
  CampaignDetailsDataState,
} from '../../types';
import { Strings } from '../../constants';

export const useCampaignDetails = (
  campaignId: string,
  selectedHeaderOptionId: number
) => {
  const workspaceId: string = useAppSelector(getWorkspaceId) ?? '';
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  // API Query Hook
  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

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

  const fetchCampaignByIdApiCall = () => {
    fetchCampaignById({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      campaignId,
    });
  };

  useEffect(() => {
    if (
      (campaignId && selectedHeaderOptionId === 2) ||
      selectedHeaderOptionId === 0
    ) {
      fetchCampaignByIdApiCall();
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
                },
                {
                  name: `${Strings.IMPRESSION}s`,
                  number: campaignFunnel.MESSAGE_SEEN?.number ?? 0,
                },
                {
                  name: Strings.ENGAGED,
                  number: campaignFunnel.engagedCount?.number ?? 0,
                },
                {
                  name: Strings.ORDERED,
                  number: campaignFunnel.orderedCount?.number ?? 0,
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
  return { fetchCampaignByIdApiCall, campaignDetails };
};
