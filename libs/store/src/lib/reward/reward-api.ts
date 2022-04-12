import { zonoApi } from '../api';
import { Reward } from './reward-model';

export const rewardApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getRewardCatalogue: builder.query<Reward, void>({
      query: () => ({
        url: 'rewards/catalogue',
        method: 'GET',
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useGetRewardCatalogueQuery, useLazyGetRewardCatalogueQuery } = rewardApi;
