import { Api } from '../../lib';
import { HierarchyResponse } from './model';

export const hierarchyApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getHierarchyList: builder.query<HierarchyResponse, { workspaceId: string }>(
      {
        query(arg) {
          return {
            url: `groups-hierarchies/${arg.workspaceId}`,
            method: 'GET',
          };
        },
      }
    ),
    // getHierarchy: builder.query<
    //   HierarchyResponse,
    //   { workspaceId: string; params: { groupsHierarchyId: string } }
    // >({
    //   query(arg) {
    //     return {
    //       url: `groups-hierarchies/${arg?.workspaceId}`,
    //       method: 'GET',
    //       params: arg?.params,
    //     };
    //   },
    // }),
  }),
});

export const { useGetHierarchyListQuery, useLazyGetHierarchyListQuery } =
  hierarchyApi;
