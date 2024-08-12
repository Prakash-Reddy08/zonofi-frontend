import { zonoApi } from '../api';
import {
  CampaignDetailsRequest,
  CampaignDetailsResponse,
  CampaignsRequest,
} from './campaign-model';

export const campaignApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getCampaigns: builder.query<any, CampaignsRequest>({
      query: (args) => {
        return {
          url: `hub/commerce-v2/campaigns/${args?.workspaceId}`,
          params: args?.params,
          method: 'GET',
        };
      },
    }),
    getCampaignDetails: builder.query<
      CampaignDetailsResponse,
      CampaignDetailsRequest
    >({
      query: (args) => {
        return {
          url: `hub/commerce-v2/campaigns/${args?.workspaceId}/${args?.campaignId}`,
          params: args?.params,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useLazyGetCampaignsQuery, useLazyGetCampaignDetailsQuery } =
  campaignApi;
