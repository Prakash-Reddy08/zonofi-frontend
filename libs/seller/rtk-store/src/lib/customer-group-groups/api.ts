import { Api } from '../api/root-api';
import _ from 'lodash';
import {
  CreateGroupHierarchy,
  CreateGroupHierarchyResponse,
  CustomerGroupChildGroup,
  CustomerGroupModel,
} from './modal';
import { addCustomerGroups, getCustomerGroupSuccess } from './slice';

export const customerGroupGroupsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerGroups: builder.query<
      CustomerGroupModel[],
      { workspaceId: string }
    >({
      query: (arg) => ({
        url: `customergroups/communication-groups/${arg.workspaceId}?lazy=true&format=FLAT`,
        method: 'GET',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          let customerGroups = data;
          customerGroups = customerGroups.map((group) => {
            const temp = { ...group, isParent: true };
            return temp;
          });
          dispatch(getCustomerGroupSuccess({ customerGroups: customerGroups }));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    createGroupHierarchy: builder.mutation<
      CreateGroupHierarchyResponse[],
      { workspaceId: string; createGroupHierarchy: CreateGroupHierarchy }
    >({
      query: (args) => {
        return {
          url: `groups-hierarchies/groups/${args.workspaceId}`,
          body: args.createGroupHierarchy,
          method: 'POST',
        };
      },
    }),
    getChildCustomerGroups: builder.query<
      CustomerGroupChildGroup[],
      { workspaceId: string; parentGroupId: string }
    >({
      query: (arg) => ({
        url: `customergroups/communication-groups/${arg.workspaceId}?parentGroupId=${arg.parentGroupId}&lazy=true&format=FLAT`,
        method: 'GET',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const customerGroups = data;
          dispatch(addCustomerGroups(customerGroups));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetCustomerGroupsQuery,
  useLazyGetChildCustomerGroupsQuery,
  useCreateGroupHierarchyMutation,
} = customerGroupGroupsApi;
