import { zonoApi } from '../api/zonoApi';
import { updateCatalogPreference } from '../user-auth';
import {
  CatalogueView,
  ConfigDetailsRequest,
  ConfigDetailsResponse,
} from './config-model';

export const configApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getConfigDetails: builder.mutation<
      ConfigDetailsResponse,
      ConfigDetailsRequest
    >({
      query(arg) {
        return {
          url: `configsettings/config`,
          params: { ...arg, random: Math.random() },
          method: 'GET',
        };
      },
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((res) => {
            if (res.data.config.catalogueView === CatalogueView.ListView) {
              dispatch(updateCatalogPreference(undefined));
            }
          })
          .catch((e) => console.log('getConfigDetails', e));
      },
    }),
  }),
});

export const { useGetConfigDetailsMutation } = configApi;
