import { camelCase, startCase } from 'lodash';
import {
  addListInputItems,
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

export const handleTreeToFilterData = (
  TreeData: any[],
  idKey: string,
  valueKey: string,
  filterKey: string
) => {
  const appliedFilters = store.getState()?.filtersData?.appliedFilters;
  const key = filterKey as TreeInputItemOptions;
  const filterInputs = appliedFilters?.treeInputItem?.[key] || [];
  const selectedItems = filterInputs
    .filter((x) => x.selected)
    ?.map((x) => x.id);

  const traverseRoutes = (alltreeData) => {
    return alltreeData?.map((treeData) => {
      return {
        id: treeData?.[idKey] || '',
        value: treeData?.[valueKey] || '',
        selected: selectedItems.includes(treeData?.[idKey] || false),
        TreeData:
          treeData?.TreeData && treeData?.TreeData.length > 0
            ? traverseRoutes(treeData.TreeData)
            : [],
      };
    });
  };

  return traverseRoutes(TreeData);
};

// Sample Data
export const RoutesData = [
  {
    id: '1',
    city: 'Hyderabad',
    TreeData: [
      {
        id: '1.1',
        city: 'A',
        TreeData: [{ id: '1.1a', city: 'B', TreeData: [] }],
      },
      { id: '1.2', city: 'C', TreeData: [] },
    ],
  },
  {
    id: '2',
    city: 'Delhi',
    TreeData: [
      {
        id: '2.1',
        city: 'D',
        TreeData: [{ id: '2.1a', city: 'E', TreeData: [] }],
      },
      {
        id: '2.2',
        city: 'F',
        TreeData: [{ id: '2.2a', city: 'G', TreeData: [] }],
      },
      {
        id: '2.3',
        city: 'G',
        TreeData: [{ id: '2.3a', city: 'G', TreeData: [] }],
      },
      {
        id: '2.4',
        city: 'H',
        TreeData: [{ id: '2.4a', city: 'G', TreeData: [] }],
      },
    ],
  },
  {
    id: '3',
    city: 'Mumbai',
    TreeData: [
      { id: '3.1', city: 'G', TreeData: [] },
      {
        id: '3.2',
        city: 'I',
        TreeData: [{ id: '3.2a', city: 'J', TreeData: [] }],
      },
      {
        id: '3.3',
        city: 'J',
        TreeData: [{ id: '3.3a', city: 'J', TreeData: [] }],
      },
      {
        id: '3.4',
        city: 'K',
        TreeData: [{ id: '3.4a', city: 'J', TreeData: [] }],
      },
    ],
  },
  {
    id: '4',
    city: 'Bangalore',
    TreeData: [
      {
        id: '4.1',
        city: 'K',
        TreeData: [{ id: '4.1a', city: 'L', TreeData: [] }],
      },
      {
        id: '4.2',
        city: 'M',
        TreeData: [{ id: '4.2a', city: 'N', TreeData: [] }],
      },
    ],
  },
  {
    id: '5',
    city: 'Chennai',
    TreeData: [
      {
        id: '5.1',
        city: 'O',
        TreeData: [{ id: '5.1a', city: 'P', TreeData: [] }],
      },
      { id: '5.2', city: 'Q', TreeData: [] },
    ],
  },
  {
    id: '6',
    city: 'Kolkata',
    TreeData: [
      {
        id: '6.1',
        city: 'S',
        TreeData: [{ id: '6.1a', city: 'T', TreeData: [] }],
      },
      {
        id: '6.2',
        city: 'U',
        TreeData: [{ id: '6.2a', city: 'V', TreeData: [] }],
      },
    ],
  },
  {
    id: '7',
    city: 'Pune',
    TreeData: [
      { id: '7.1', city: 'W', TreeData: [] },
      { id: '7.2', city: 'Y', TreeData: [] },
    ],
  },
  {
    id: '8',
    city: 'Ahmedabad',
    TreeData: [
      {
        id: '8.1',
        city: 'AA',
        TreeData: [
          {
            id: '8.1a',
            city: 'BB',
            TreeData: [
              {
                id: '8.1a.1',
                city: 'Y',
                TreeData: [
                  { id: '8.1a.1a', city: 'Y1', TreeData: [] },
                  { id: '8.1a.1b', city: 'Y2', TreeData: [] },
                ],
              },
            ],
          },
        ],
      },
      {
        id: '8.2',
        city: 'CC',
        TreeData: [{ id: '8.2a', city: 'DD', TreeData: [] }],
      },
    ],
  },
  {
    id: '9',
    city: 'Jaipur',
    TreeData: [],
  },
  {
    id: '10',
    city: 'Lucknow',
    TreeData: [],
  },
];

export const SegmentsData = [
  {
    id: '1',
    name: 'Asit Agency',
    TreeData: [
      {
        id: '1.1',
        name: 'Kirana',
        TreeData: [{ id: '1.1a', name: 'Destiny', TreeData: [] }],
      },
      { id: '1.2', name: 'Store', TreeData: [] },
    ],
  },
  {
    id: '2',
    name: 'Beta Traders',
    TreeData: [
      {
        id: '2.1',
        name: 'Wholesale',
        TreeData: [{ id: '2.1a', name: 'Metro City', TreeData: [] }],
      },
      {
        id: '2.2',
        name: 'Depot',
        TreeData: [
          { id: '2.1a', name: 'Metro City', TreeData: [] },
          { id: '2.1b', name: 'City', TreeData: [] },
          { id: '2.1c', name: 'Metro ', TreeData: [] },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'Gamma Supplies',
    TreeData: [
      {
        id: '3.1',
        name: 'Stationery',
        TreeData: [{ id: '3.1a', name: 'Central Town', TreeData: [] }],
      },
      { id: '3.2', name: 'Warehouse', TreeData: [] },
    ],
  },
  {
    id: '4',
    name: 'Delta Distributors',
    TreeData: [
      {
        id: '4.1',
        name: 'FMCG',
        TreeData: [],
      },
      { id: '4.2', name: 'Outlet', TreeData: [] },
    ],
  },
  {
    id: '5',
    name: 'Epsilon Enterprises',
    TreeData: [
      {
        id: '5.1',
        name: 'Electronics',
        TreeData: [{ id: '5.1a', name: 'Tech Park', TreeData: [] }],
      },
      { id: '5.2', name: 'Retail', TreeData: [] },
    ],
  },
  {
    id: '6',
    name: 'Zeta Ventures',
    TreeData: [
      {
        id: '6.1',
        name: 'Fashion',
        TreeData: [],
      },
      {
        id: '6.2',
        name: 'Boutique',
        TreeData: [
          {
            id: '6.2a',
            name: 'Makeup',
            TreeData: [
              {
                id: '6.2a.1',
                name: 'Beauty',
                TreeData: [
                  {
                    id: '6.2a.1a',
                    name: 'Female',
                    TreeData: [
                      {
                        id: '6.2a.1a.1',
                        name: 'Near metro',
                        TreeData: [],
                      },
                      {
                        id: '6.2a.1a.2',
                        name: 'Come with',
                        TreeData: [],
                      },
                      {
                        id: '6.2a.1a.3',
                        name: 'Money',
                        TreeData: [
                          {
                            id: '6.2a.1a.3a',
                            name: 'And Gold',
                            TreeData: [],
                          },
                          {
                            id: '6.2a.1a.3b',
                            name: 'And food',
                            TreeData: [],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          { id: '6.2b', name: 'town', TreeData: [] },
        ],
      },
    ],
  },
  {
    id: '7',
    name: 'Eta Logistics',
    TreeData: [],
  },
  {
    id: '8',
    name: 'Theta Marketing',
    TreeData: [],
  },
  {
    id: '9',
    name: 'Iota Innovations',
    TreeData: [],
  },
  {
    id: '10',
    name: 'Kappa Solutions',
    TreeData: [],
  },
];
