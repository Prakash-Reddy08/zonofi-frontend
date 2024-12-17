import { camelCase, startCase } from 'lodash';
import {
  addListInputItems,
  addTreeInputItems,
  ListInputItemOptions,
  mapDataToInputItemsFromAppliedFilter,
  TreeInputItemOptions,
} from '../filter';
import { CustomerThreadStatusFilter, GetThreadFiltersResponse } from './model';
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { store } from '../root';

export const getCommonThreadFilterItems = (
  data: GetThreadFiltersResponse
): {
  data: any[];
  idKey: string;
  valueKey: string;
  optionKey: string;
}[] => {
  return [
    {
      data: data?.customers || [],
      idKey: 'inviteId',
      valueKey: 'name',
      optionKey: ListInputItemOptions.customers,
    },
    {
      data: data?.cfas || [],
      idKey: 'id',
      valueKey: 'cfaCode',
      optionKey: ListInputItemOptions.threadCfa,
    },
    {
      data: data?.members || [],
      idKey: 'inviteId',
      valueKey: 'employeeName',
      optionKey: ListInputItemOptions.threadTeamMembers,
    },
    {
      data: data?.divisions || [],
      idKey: 'id',
      valueKey: 'code',
      optionKey: ListInputItemOptions.threadDivision,
    },
  ];
};

export const handleCustomerStatusFilters = (
  dispatch: ThunkDispatch<any, any, AnyAction>,
  statusData: CustomerThreadStatusFilter
) => {
  const statusArray =
    Object.entries(statusData || {})
      ?.filter(([_, value]) => value.length)
      .flatMap(([key, value]) =>
        value.map((valKey: string) => {
          const depKey = `${startCase(camelCase(key))} ${startCase(
            camelCase(valKey)
          )}`;
          return { id: depKey, value: depKey };
        })
      ) || [];

  const customerStatusInputItems = mapDataToInputItemsFromAppliedFilter(
    statusArray,
    'id',
    'value',
    ListInputItemOptions.threadStatus
  );

  dispatch(
    addListInputItems({
      inputItems: customerStatusInputItems,
      key: ListInputItemOptions.threadStatus,
    })
  );
};

export const handleIssueStatusFilters = (
  dispatch: ThunkDispatch<any, any, AnyAction>,
  data: { issueStatus?: string[]; transactionType?: string[] }
) => {
  const issueStatusMap =
    data?.issueStatus?.map((id) => ({ id, value: id })) || [];
  const transactionStatusMap =
    data?.transactionType?.map((id) => ({ id, value: id })) || [];

  const issueStatusInputItems = mapDataToInputItemsFromAppliedFilter(
    issueStatusMap,
    'id',
    'value',
    ListInputItemOptions.threadStatus
  );

  const transactionStatusInputItems = mapDataToInputItemsFromAppliedFilter(
    transactionStatusMap,
    'id',
    'value',
    ListInputItemOptions.issueType
  );

  dispatch(
    addListInputItems({
      inputItems: issueStatusInputItems,
      key: ListInputItemOptions.threadStatus,
    })
  );

  dispatch(
    addListInputItems({
      inputItems: transactionStatusInputItems,
      key: ListInputItemOptions.issueType,
    })
  );
};

// Sample Data
export const Routes = [
  {
    id: '1',
    city: 'Hyderabad',
    Routes: [
      { id: '1.1', city: 'A', Routes: [{ id: '1.1a', city: 'B', Routes: [] }] },
      { id: '1.2', city: 'C', Routes: [] },
    ],
  },
  {
    id: '2',
    city: 'Delhi',
    Routes: [
      { id: '2.1', city: 'D', Routes: [{ id: '2.1a', city: 'E', Routes: [] }] },
      { id: '2.2', city: 'F', Routes: [{ id: '2.2a', city: 'G', Routes: [] }] },
      { id: '2.3', city: 'G', Routes: [{ id: '2.3a', city: 'G', Routes: [] }] },
      { id: '2.4', city: 'H', Routes: [{ id: '2.4a', city: 'G', Routes: [] }] },
    ],
  },
  {
    id: '3',
    city: 'Mumbai',
    Routes: [
      { id: '3.1', city: 'G', Routes: [] },
      { id: '3.2', city: 'I', Routes: [{ id: '3.2a', city: 'J', Routes: [] }] },
      { id: '3.3', city: 'J', Routes: [{ id: '3.3a', city: 'J', Routes: [] }] },
      { id: '3.4', city: 'K', Routes: [{ id: '3.4a', city: 'J', Routes: [] }] },
    ],
  },
  {
    id: '4',
    city: 'Bangalore',
    Routes: [
      { id: '4.1', city: 'K', Routes: [{ id: '4.1a', city: 'L', Routes: [] }] },
      { id: '4.2', city: 'M', Routes: [{ id: '4.2a', city: 'N', Routes: [] }] },
    ],
  },
  {
    id: '5',
    city: 'Chennai',
    Routes: [
      { id: '5.1', city: 'O', Routes: [{ id: '5.1a', city: 'P', Routes: [] }] },
      { id: '5.2', city: 'Q', Routes: [] },
    ],
  },
  {
    id: '6',
    city: 'Kolkata',
    Routes: [
      { id: '6.1', city: 'S', Routes: [{ id: '6.1a', city: 'T', Routes: [] }] },
      { id: '6.2', city: 'U', Routes: [{ id: '6.2a', city: 'V', Routes: [] }] },
    ],
  },
  {
    id: '7',
    city: 'Pune',
    Routes: [
      { id: '7.1', city: 'W', Routes: [] },
      { id: '7.2', city: 'Y', Routes: [] },
    ],
  },
  {
    id: '8',
    city: 'Ahmedabad',
    Routes: [
      {
        id: '8.1',
        city: 'AA',
        Routes: [{ id: '8.1a', city: 'BB', Routes: [] }],
      },
      {
        id: '8.2',
        city: 'CC',
        Routes: [{ id: '8.2a', city: 'DD', Routes: [] }],
      },
    ],
  },
  {
    id: '9',
    city: 'Jaipur',
    Routes: [
      {
        id: '9.1',
        city: 'EE',
        Routes: [{ id: '9.1a', city: 'FF', Routes: [] }],
      },
      {
        id: '9.2',
        city: 'GG',
        Routes: [{ id: '9.2a', city: 'HH', Routes: [] }],
      },
    ],
  },
  {
    id: '10',
    city: 'Lucknow',
    Routes: [
      {
        id: '10.1',
        city: 'II',
        Routes: [{ id: '10.1a', city: 'JJ', Routes: [] }],
      },
      {
        id: '10.2',
        city: 'KK',
        Routes: [{ id: '10.2a', city: 'LL', Routes: [] }],
      },
    ],
  },
];

export const handleRoutesToFilterData = (
  dispatch: ThunkDispatch<any, any, AnyAction>
) => {
  // Usage
  const idKey = 'id';
  const valueKey = 'city';
  const filterKey = 'city';
  const appliedFilters = store.getState()?.filtersData?.appliedFilters;
  const key = filterKey as ListInputItemOptions;
  const filterInputs = appliedFilters?.listInputItem?.[key] || [];
  const selectedItems = filterInputs
    .filter((x) => x.selected)
    ?.map((x) => x.id);

  const traverseRoutes = (routes) => {
    return routes?.map((route) => {
      return {
        id: route?.[idKey] || '',
        value: route?.[valueKey] || '',
        selected: selectedItems.includes(route?.[idKey] || false),
        Routes:
          route?.Routes && route?.Routes.length > 0
            ? traverseRoutes(route.Routes)
            : [],
      };
    });
  };

  dispatch(
    addTreeInputItems({
      inputItems: traverseRoutes(Routes),
      key: TreeInputItemOptions.threadRoutes,
    })
  );
};
