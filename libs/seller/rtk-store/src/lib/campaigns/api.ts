import { updateTourItemsThroughNormalFlow } from '../tour/utilities';
import { updateTourProgress } from '../tour/firebase-controller';
import {
  getActiveChecklistItemIndex,
  getActiveTourTooltipIndex,
  getTourDataFromFirbase,
  updateActiveChecklistItemIndex,
  updateActiveChecklistItemIndexDB,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
} from './../tour/slice';
import _ from 'lodash';
import { Api } from '../api';
import {
  addListInputItems,
  createListFiltersData,
  ListFilterKeys,
  ListInputItemOptions,
  mapDataToInputItems,
  mapDataToInputItemsFromAppliedFilter,
  Mappings,
  MobileSiftScreen,
  SiftScreenEnum,
  updateMobileFiltersByScreen,
  updateSiftByScreen,
} from '../filter';
import {
  CreateCampaignRequest,
  CreateCampaignResponse,
  CampaignListRequest,
  CampaignListResponse,
  CampaignRequest,
  CampaignResponse,
  UpdateCampaignRequest,
  SendChannelCampaignResponse,
  SendChannelCampaignRequest,
  CampaignDetailsResponse,
  CampaignDetailsRequest,
  CampaignCustomersResponse,
  CampaignCustomersRequest,
  CampaignProductsResponse,
  CampaignProductsRequest,
  RemoveProductFromCampaigntResponse,
  RemoveProductFromCampaignRequest,
  RemoveCustomerFromCampaigntResponse,
  RemoveCustomerProductFromCampaignRequest,
  CampaignDetailsV2Response,
  CampaignDetailsV2Request,
  CampaignFiltersResponse,
  CampaignFiltersRequest,
  PublishCampaignResponse,
  PublishCampaignRequest,
  CampaignCustomerUploadResponse,
  CampaignCustomerUploadRequest,
  CampaignCustomerReportDownloadRequest,
  CampaignRevenueResponse,
  CampaignRevenueRequest,
  RevenueBreakdownResponse,
  RevenueBreakdownRequest,
  CampaignReportResponse,
  CampaignReportRequest,
  CreateTrialCampaignResponse,
  CreateTrialCampaignRequest,
  CampaignAudienceResponse,
  CampaignAudienceRequest,
  CampaignAttemptsResponse,
  CampaignAttemptsRequest,
  DeleteCampaignAudienceResponse,
  DeleteCampaignAudienceRequest,
  DeleteCamapaignTeamMemberResponse,
  DeleteCampaignTeamMemberRequest,
  DeleteBotFromCampaignResponse,
  DeleteBotFromCampaignRequest,
  RemoveAllProductFromCampaignRequest,
} from './model';
import { isWeb } from '@zonofi/common';
import { getIsTourActive } from '../tour';
import { store } from '../root';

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
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          const statusArray = [
            { id: '0', name: 'Published' },
            { id: '1', name: 'Not Published' },
          ];
          const statusList = mapDataToInputItems(
            statusArray,
            'id',
            'name'
          ).filter((x: any) => x.value);

          dispatch(
            addListInputItems({
              inputItems: statusList,
              key: ListInputItemOptions.campaignStatus,
            })
          );

          if (
            request.body.get('sendNow') &&
            response?.data?.statusCode === 201
          ) {
            if (getIsTourActive(store.getState())) {
              if (getActiveTourTooltipIndex(store.getState()) === 10) {
                dispatch(
                  updateActiveTourTooltipIndex(
                    getActiveTourTooltipIndex(store.getState()) + 1
                  )
                );
                const checklistItemId = getTourDataFromFirbase(
                  store.getState()
                )?.find(
                  (item) =>
                    item?.order ===
                    getActiveChecklistItemIndex(store.getState())
                )?.id;
                checklistItemId && updateTourProgress(checklistItemId);
              }
            } else {
              updateTourItemsThroughNormalFlow(
                false,
                getTourDataFromFirbase(store.getState()),
                9
              );
            }
          }
        });
      },
      transformResponse: (
        createResponse: CreateCampaignResponse,
        meta,
        arg
      ) => {
        const startDate = arg?.body.get('startDate');

        return {
          ...createResponse,
          isScheduled: !_.isNull(startDate) ? true : false,
        };
      },
    }),
    deleteCampaign: builder.mutation<any, any>({
      query(args) {
        return {
          url: `hub/commerce-v2/campaigns/${args?.workspaceId}/${args?.campaignId}`,
          method: 'DELETE',
          params: {
            sellerWorkspaceId: args?.workspaceId,
          },
        };
      },
    }),
    getAllCampaigns: builder.mutation<
      CampaignListResponse,
      CampaignListRequest
    >({
      query({ workspaceId, sellerWorkspaceId, body, params }) {
        return {
          url: `hub/commerce-v2/campaigns/list/${workspaceId}`,
          method: 'POST',
          params: { ...params, sellerWorkspaceId, random: Math.random() },
          body,
        };
      },
    }),
    getCampaignById: builder.query<CampaignResponse, CampaignRequest>({
      query({ workspaceId, campaignId, sellerWorkspaceId, customerId }) {
        return {
          url: `hub/commerce-v2/campaigns/${workspaceId}/${campaignId}`,
          method: 'GET',
          params: { sellerWorkspaceId, customerId, random: Math.random() },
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
    sendChannelCampaign: builder.mutation<
      SendChannelCampaignResponse,
      SendChannelCampaignRequest
    >({
      query(props) {
        return {
          url: `hub/communication-v2/api/communicate/send`,
          method: 'POST',
          body: props,
        };
      },
    }),
    getCampaignDetails: builder.query<
      CampaignDetailsResponse,
      CampaignDetailsRequest
    >({
      query(args) {
        return {
          url: `/hub/commerce-v2/campaigns/details/${args?.workspaceId}`,
          method: 'GET',
          params: { ...args, random: Math.random() },
        };
      },
    }),
    getCampaignCustomers: builder.query<
      CampaignCustomersResponse,
      CampaignCustomersRequest
    >({
      query({ workspaceId, ...params }) {
        return {
          url: `/hub/commerce-v2/campaigns/customers/${workspaceId}`,
          method: 'GET',
          params: { ...params, random: Math.random() },
        };
      },
    }),

    getCampaignProducts: builder.mutation<
      CampaignProductsResponse,
      CampaignProductsRequest
    >({
      query({ workspaceId, sellerWorkspaceId, ...body }) {
        return {
          url: `/hub/commerce-v2/campaigns/products/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),
    getCampaignDetailsV2: builder.query<
      CampaignDetailsV2Response,
      CampaignDetailsV2Request
    >({
      query: (args) => {
        return {
          url: `hub/commerce-v2/campaigns/details/customer/${args?.workspaceId}`,
          params: { ...args?.params, random: Math.random() },
          method: 'GET',
        };
      },
    }),
    removeProductFromCampaign: builder.mutation<
      RemoveProductFromCampaigntResponse,
      RemoveProductFromCampaignRequest
    >({
      query({ productVariantIds, ...params }) {
        return {
          url: `/hub/commerce-v2/campaigns/products`,
          method: 'DELETE',
          params: params,
          body: { productVariantIds },
        };
      },
    }),
    removeAllProductFromCampaign: builder.mutation<
      RemoveProductFromCampaigntResponse,
      RemoveAllProductFromCampaignRequest
    >({
      query({ body, ...params }) {
        return {
          url: `/hub/commerce-v2/campaigns/products/${params?.sellerWorkspaceId}/${params?.campaignId}`,
          method: 'DELETE',
          params: params,
          body: body,
        };
      },
    }),
    removeCustomerFromCampaign: builder.mutation<
      RemoveCustomerFromCampaigntResponse,
      RemoveCustomerProductFromCampaignRequest
    >({
      query({ customerIds, ...params }) {
        return {
          url: `/hub/commerce-v2/campaigns/customers`,
          method: 'DELETE',
          params: { ...params, random: Math.random() },
          body: { customerIds, workspaceId: params.sellerWorkspaceId },
        };
      },
    }),

    publishCampaign: builder.mutation<
      PublishCampaignResponse,
      PublishCampaignRequest
    >({
      query({ workspaceId, sellerWorkspaceId, body }) {
        return {
          url: `/hub/commerce-v2/campaigns/publish/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
      onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          if (response?.data) {
            if (getIsTourActive(store.getState())) {
              if (getActiveTourTooltipIndex(store.getState()) === 13) {
                dispatch(updateActiveTourTooltipIndex(11));
                const checklistItemId = getTourDataFromFirbase(
                  store.getState()
                )?.find(
                  (item) =>
                    item?.order ===
                    getActiveChecklistItemIndex(store.getState())
                )?.id;
                checklistItemId && updateTourProgress(checklistItemId);
              }
            } else {
              updateTourItemsThroughNormalFlow(
                false,
                getTourDataFromFirbase(store.getState()),
                8
              );
            }
            dispatch(updateActiveChecklistItemIndex(8));
            dispatch(updateActiveChecklistItemIndexDB(8));
          }
        });
      },
    }),
    getCampaignFilters: builder.query<
      CampaignFiltersResponse,
      CampaignFiltersRequest
    >({
      query({ workspaceId, ...params }) {
        return {
          url: `/hub/commerce-v2/campaigns/filter/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          const { data } = response;
          if (isWeb()) {
            const statusArray =
              data?.status?.map((status) => ({
                id: status,
                name: status,
                eitherOr: true,
                selected: false,
              })) ?? [];
            const imagePreviewArray = data?.imagePreview?.map(
              (imagePreview) => ({
                id: imagePreview,
                name:
                  imagePreview === 'LIST'
                    ? 'One Frame'
                    : imagePreview === 'CUSTOM'
                    ? 'Custom'
                    : 'Carousel',
                eitherOr: true,
                selected: false,
              })
            );
            const audienceTypeArray = data?.audienceType?.map((type) => ({
              id: type,
              name: type,
              eitherOr: true,
              selected: false,
            }));
            const botTypeArray = data?.bots?.map((type) => ({
              id: type?.id,
              name: type?.name,
              eitherOr: true,
              selected: false,
            }));
            const adSourceArray = data?.adSource?.map((type) => ({
              id: type,
              name: type,
              eitherOr: true,
              selected: false,
            }));

            const statusList = mapDataToInputItems(
              statusArray,
              'id',
              'name',
              'false'
            )?.filter((x: any) => x.value);

            const imagePreviewList = mapDataToInputItems(
              imagePreviewArray,
              'id',
              'name',
              'false'
            )?.filter((x: any) => x?.value);

            const audienceTypeList = mapDataToInputItems(
              audienceTypeArray,
              'id',
              'name',
              'false',
              true
            )?.filter((x: any) => x?.value);

            const botTypeList = mapDataToInputItems(
              botTypeArray,
              'id',
              'name',
              'false'
            ).filter((x: any) => x.value);

            const adSourceList = mapDataToInputItems(
              adSourceArray,
              'id',
              'name',
              'false',
              true
            )?.filter((x: any) => x?.value);
            // dispatch(
            //   addListInputItems({
            //     inputItems: botTypeArray,
            //     key: ListInputItemOptions.botTypeList,
            //   })
            // );

            dispatch(
              updateSiftByScreen({
                screen: SiftScreenEnum.CAMPAIGN_LIST_SCREEN,
                filters: {
                  campaignStatus: statusList,
                  imagePreview: imagePreviewList,
                  audienceType: audienceTypeList,
                  adSource: adSourceList,
                  botTypeList: botTypeList,
                },
              })
            );
            dispatch(
              updateSiftByScreen({
                screen: SiftScreenEnum.SEND_CAMPAIGN_SCREEN,
                filters: {
                  campaignStatus: statusList,
                  imagePreview: imagePreviewList,
                  audienceType: audienceTypeList,
                  adSource: adSourceList,
                  botTypeList: botTypeList,
                },
              })
            );
          } else {
            const mappings: Mappings<CampaignFiltersResponse>[] = [
              {
                dataKey: 'imagePreview',
                idKey: '',
                valueKey: '',
                filterKey: ListFilterKeys.CampaignMode,
                updateValues: true,
              },
              {
                dataKey: 'status',
                idKey: '',
                valueKey: '',
                filterKey: ListFilterKeys.CampaignStatus,
              },
              {
                dataKey: 'audienceType',
                idKey: '',
                valueKey: '',
                filterKey: ListFilterKeys.CampaignType,
              },
            ];
            const listFilter = createListFiltersData(data, mappings);
            dispatch(
              updateMobileFiltersByScreen({
                screen: MobileSiftScreen.CAMPAIGNS,
                filter: { listFilter },
              })
            );
          }
        });
      },
    }),

    CampaignCustomerUpload: builder.mutation<
      CampaignCustomerUploadResponse,
      CampaignCustomerUploadRequest
    >({
      query({ workspaceId, sellerWorkspaceId, body }) {
        return {
          url: `/hub/commerce-v2/campaigns/details/customers/upload/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),

    CampaignCustomerReportDownload: builder.mutation<
      string,
      CampaignCustomerReportDownloadRequest
    >({
      query(params) {
        return {
          url: `/hub/reports/api/v2/campaign/download`,
          method: 'POST',
          body: params,
          responseHandler: (response) => response.blob(),
        };
      },
    }),

    getRevenueReport: builder.mutation<
      CampaignRevenueResponse,
      CampaignRevenueRequest
    >({
      query: (args) => {
        return {
          url: `/hub/reports/api/v2/campaign/revenue-report`,
          method: 'POST',
          body: args,
        };
      },
    }),

    getCampaignReport: builder.mutation<
      CampaignReportResponse,
      CampaignReportRequest
    >({
      query: (args) => {
        return {
          url: `/hub/reports/api/v2/revenue-by-source`,
          method: 'POST',
          body: args,
        };
      },
    }),
    createTrialCampaign: builder.mutation<
      CreateTrialCampaignResponse,
      CreateTrialCampaignRequest
    >({
      query: (args) => {
        return {
          url: `hub/commerce-v2/campaigns/trial/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          params: args.params,
        };
      },
    }),
    //
    getCampaignAudience: builder.query<
      CampaignAudienceResponse,
      CampaignAudienceRequest
    >({
      query: (args) => {
        return {
          url: `/hub/commerce-v2/campaigns/audience/${args.workspaceId}`,
          method: 'GET',
          params: args,
        };
      },
    }),
    getCampaignAttempts: builder.query<
      CampaignAttemptsResponse,
      CampaignAttemptsRequest
    >({
      query: (args) => {
        const {
          campaignStatusList,
          dynamicSegmentsList,
          routesList,
          segmentsList,
          ...otherParams
        } = args;
        return {
          url: `/hub/commerce-v2/campaigns/attempt/${args.workspaceId}`,
          method: 'GET',
          params: {
            ...otherParams,
            ...(!_.isEmpty(campaignStatusList)
              ? { 'campaignStatus[]': campaignStatusList }
              : {}),
            ...(!_.isEmpty(dynamicSegmentsList)
              ? { 'dynamicSegmentIds[]': dynamicSegmentsList }
              : {}),
            ...(!_.isEmpty(routesList) ? { 'routeIds[]': routesList } : {}),
            ...(!_.isEmpty(segmentsList)
              ? { 'segmentIds[]': segmentsList }
              : {}),
          },
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          const { data } = response;
          const campaignStatusArray =
            data?.data?.filters?.campaignStatus.map((status) => ({
              id: status.key,
              name: status.formattedKey,
              selected: false,
            })) ?? [];

          const dynamicSegmentsArray = data?.data?.filters?.dynamicSegments.map(
            (dynamic) => ({
              id: dynamic.id,
              name: dynamic.name,
              selected: false,
            })
          );

          const routesArray = data?.data?.filters?.routes?.map((route) => ({
            id: route?.id,
            name: route?.name,
            selected: false,
          }));

          const segmentsArray = data?.data?.filters?.segments?.map(
            (segment) => ({
              id: segment?.id,
              name: segment?.name,
              selected: false,
            })
          );

          const campaignStatus = mapDataToInputItemsFromAppliedFilter(
            campaignStatusArray,
            'id',
            'name',
            ListInputItemOptions.campaignStatus
          )?.filter((x: any) => x.value);

          const dynamicSegments = mapDataToInputItemsFromAppliedFilter(
            dynamicSegmentsArray,
            'id',
            'name',
            ListInputItemOptions.dynamicSegments
          )?.filter((x: any) => x.value);

          const routes = mapDataToInputItemsFromAppliedFilter(
            routesArray,
            'id',
            'name',
            ListInputItemOptions.routes
          )?.filter((x: any) => x.value);

          const segments = mapDataToInputItemsFromAppliedFilter(
            segmentsArray,
            'id',
            'name',
            ListInputItemOptions.segments
          )?.filter((x: any) => x.value);

          dispatch(
            updateSiftByScreen({
              screen: SiftScreenEnum.CAMPAIGN_ATTEMPTS,
              filters: {
                campaignStatus,
                dynamicSegments,
                routes,
                segments,
              },
            })
          );
        });
      },
    }),
    deleteCampaignAudience: builder.mutation<
      DeleteCampaignAudienceResponse,
      DeleteCampaignAudienceRequest
    >({
      query: (args) => {
        return {
          url: `/hub/commerce-v2/campaigns/audience/${args.workspaceId}/${args.campaignId}`,
          method: 'DELETE',
          params: { sellerWorkspaceId: args.workspaceId },
          body: args.body,
        };
      },
    }),

    deleteCampaignTeamMember: builder.mutation<
      DeleteCamapaignTeamMemberResponse,
      DeleteCampaignTeamMemberRequest
    >({
      query: (args) => {
        return {
          url: `/hub/commerce-v2/campaigns/team-member/${args.workspaceId}/${args.campaignId}`,
          method: 'DELETE',
          params: { sellerWorkspaceId: args.workspaceId },
          body: args.body,
        };
      },
    }),

    deleteBotFromCampaign: builder.mutation<
      DeleteBotFromCampaignResponse,
      DeleteBotFromCampaignRequest
    >({
      query: (args) => {
        return {
          url: `/api-qa.zono.digital/hub/commerce-v2/campaigns/unassign-bots/${args.sellerWorkspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId: args.sellerWorkspaceId },
          body: args.body,
        };
      },
    }),
  }),
});

export const {
  useCreateCampaignMutation,
  useGetAllCampaignsMutation,
  useLazyGetCampaignByIdQuery,
  useUpdateCampaignMutation,
  useSendChannelCampaignMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyGetCampaignCustomersQuery,
  useLazyGetCampaignDetailsV2Query,
  useRemoveCustomerFromCampaignMutation,
  useRemoveProductFromCampaignMutation,
  useGetCampaignProductsMutation,
  useLazyGetCampaignFiltersQuery,
  usePublishCampaignMutation,
  useCampaignCustomerUploadMutation,
  useCampaignCustomerReportDownloadMutation,
  useGetRevenueReportMutation,
  useGetCampaignReportMutation,
  useDeleteCampaignMutation,
  useCreateTrialCampaignMutation,
  useLazyGetCampaignAudienceQuery,
  useLazyGetCampaignAttemptsQuery,
  useDeleteCampaignAudienceMutation,
  useDeleteCampaignTeamMemberMutation,
  useDeleteBotFromCampaignMutation,
  useRemoveAllProductFromCampaignMutation,
} = campaginsApi;
