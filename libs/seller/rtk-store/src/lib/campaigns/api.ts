import { Api } from '../api';
import {
  CreateCampaignRequest,
  CreateCampaignResponse,
  CampaignListRequest,
  CampaignListResponse,
  CampaignRequest,
  CampaignResponse,
  UpdateCampaignRequest,
} from './model';

export const campaginsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createCampaign: builder.mutation<
      CreateCampaignResponse,
      CreateCampaignRequest
    >({
      query({ workspaceId, sellerWorkspaceId, body }) {
        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),
    getAllCampaigns: builder.query<CampaignListResponse, CampaignListRequest>({
      query({ workspaceId, sellerWorkspaceId }) {
        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}`,
          method: 'GET',
          params: { sellerWorkspaceId, random: Math.random() },
        };
      },
    }),
    getCampaignById: builder.query<CampaignResponse, CampaignRequest>({
      query({ workspaceId, campaignId, sellerWorkspaceId, customerId }) {
        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}/${campaignId}`,
          method: 'GET',
          params: { sellerWorkspaceId, customerId },
        };
      },
    }),
    updateCampaign: builder.mutation<CampaignResponse, UpdateCampaignRequest>({
      query({ workspaceId, campaignId, sellerWorkspaceId, body }) {
        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}/${campaignId}`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),
  }),
});

export const {
  useCreateCampaignMutation,
  useLazyGetAllCampaignsQuery,
  useLazyGetCampaignByIdQuery,
  useUpdateCampaignMutation,
} = campaginsApi;
