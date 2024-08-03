import { Api } from '../api';
import {
    CreateCampaignRequest,
    CreateCampaignResponse,
} from './model';

export const campaginsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createCampaign: builder.mutation<CreateCampaignResponse, CreateCampaignRequest>({
      query(arg) {
        const { workspaceId, ...remainParams } = arg;
        const { sellerWorkspaceId, ...body } = remainParams;

        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),
  }),
});

export const {
  useCreateCampaignMutation,
} = campaginsApi;
