import { camelCase, isEmpty, isUndefined, startCase } from 'lodash';
import {
  addListInputItems,
  FiltersData,
  InputItem,
  ListFilterInput,
  ListFilterKeys,
  ListInputItemOptions,
  mapDataToInputItems,
  mapDataToInputItemsFromAppliedFilter,
  MobileSiftScreen,
  SectionFilterInput,
  SectionFilterKeys,
  SectionInputItem,
  TreeFilterInput,
  TreeFilterKeys,
  TreeInputData,
} from '../filter';
import {
  CustomerThreadStatusFilter,
  GetThreadFiltersResponse,
  CustomerThreadTreeTypeFilter,
  FilterFolder,
} from './model';
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';
import { Channel } from '../channel';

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
      valueKey: 'name',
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
      valueKey: 'name',
      optionKey: ListInputItemOptions.threadDivision,
    },
  ];
};

export const handleCustomerStatusFilters = (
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

  const inputItems = mapDataToInputItems(statusArray, 'id', 'value');
  return inputItems as InputItem[];
};

export const handleIssueStatusFilters = (
  dispatch: ThunkDispatch<any, any, AnyAction>,
  data: { issueStatus?: string[]; transactionType?: string[] }
) => {
  const transactionStatusMap =
    data?.transactionType?.map((id) => ({ id, value: id })) || [];

  const transactionStatusInputItems = mapDataToInputItemsFromAppliedFilter(
    transactionStatusMap,
    'id',
    'value',
    ListInputItemOptions.issueType
  );

  dispatch(
    addListInputItems({
      inputItems: transactionStatusInputItems,
      key: ListInputItemOptions.issueType,
    })
  );
};

export function handleConvertToTreeInput(input: CustomerThreadTreeTypeFilter) {
  const processFolder = (folder) => {
    const validChannels = folder?.channels.filter(
      (channel: Channel) => channel?.channelName
    );

    const validSubFolders = folder?.subFolders
      .map((subFolder: FilterFolder) => processFolder(subFolder))
      .filter((sub: FilterFolder) => sub !== null);

    if (validChannels.length === 0 && validSubFolders.length === 0) {
      return null;
    }

    return {
      id: folder?.id,
      value: folder?.name,
      TreeData: [
        ...validSubFolders,
        ...validChannels.map((channel: Channel) => ({
          id: channel?.id,
          value: channel?.channelName,
          selected: false,
        })),
      ],
    };
  };

  const folders = input?.folders
    .flatMap((folder) => {
      const validChannels = folder?.channels.filter(
        (channel: Channel) => channel?.channelName
      );

      const validSubFolders = folder?.subFolders
        .map((subFolder) => processFolder(subFolder))
        .filter((sub) => sub !== null);

      return [
        ...validSubFolders,
        ...validChannels.map((channel: Channel) => ({
          id: channel?.id,
          value: channel?.channelName,
          selected: false,
        })),
      ];
    })
    .filter((item) => item !== null);

  const rootChannels = input?.rootChannels.map((channel) => ({
    id: channel?.id,
    value: channel?.channelName,
    selected: false,
    TreeData: [],
  }));

  return {
    TreeData: [...folders, ...rootChannels],
  };
}

const convertChannelsToInput = (channels: Channel[]): TreeInputData[] => {
  const data = channels
    .filter(({ channelName }) => !isEmpty(channelName))
    .map(({ id, channelName }) => {
      return {
        id,
        value: channelName,
        selected: false,
      };
    });
  return data;
};

const convertFoldersToInput = (
  folders: FilterFolder[],
  root: string
): TreeInputData[] => {
  const data: TreeInputData[] = [];
  folders.forEach(({ channels, subFolders, id, name }) => {
    const subFoldersInput = convertFoldersToInput(subFolders, root);
    const channelsInput = convertChannelsToInput(channels);
    const childrenData = [...subFoldersInput, ...channelsInput];
    if (!isEmpty(childrenData) && !isEmpty(name)) {
      if (name !== root) {
        data.push({
          id,
          value: name,
          data: childrenData,
          selected: false,
        });
      } else {
        data.push(...childrenData);
      }
    }
  });
  return data;
};

const convertToTreeInput = (
  input: CustomerThreadTreeTypeFilter,
  root: string
): TreeInputData[] => {
  const { folders, rootChannels } = input;

  const folderData = convertFoldersToInput(folders, root);
  const channelData = convertChannelsToInput(rootChannels);

  return [...folderData, ...channelData];
};

export const getThreadFilterItems = (
  data: GetThreadFiltersResponse,
  screen: MobileSiftScreen
): FiltersData => {
  const listMappings = [
    {
      data: data?.cfas || [],
      idKey: 'id',
      valueKey: 'name',
      optionKey: ListFilterKeys.Cfa,
      screen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      data: data?.members || [],
      idKey: 'inviteId',
      valueKey: 'employeeName',
      optionKey: ListFilterKeys.TeamMembers,
      screen: [
        MobileSiftScreen.CUSTOMER_THREADS,
        MobileSiftScreen.ISSUE_THREADS,
      ],
    },
    {
      data: data?.divisions || [],
      idKey: 'id',
      valueKey: 'name',
      optionKey: ListFilterKeys.Divisions,
      screen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      data: data?.customers || [],
      idKey: 'inviteId',
      valueKey: 'name',
      optionKey: ListFilterKeys.Customers,
      screen: [MobileSiftScreen.ISSUE_THREADS],
    },
  ];

  const treeMappings = [
    {
      data: data?.routes,
      optionKey: TreeFilterKeys.Routes,
      root: 'routes',
    },
    {
      data: data?.customerSegment,
      optionKey: TreeFilterKeys.Segments,
      root: 'customer_segment',
    },
  ];

  const listFilters: Partial<ListFilterInput> = {};
  const sectionFilters: Partial<SectionFilterInput> = {};
  const treeFilters: Partial<TreeFilterInput> = {};

  listMappings
    .filter(({ screen: filterScreens }) => filterScreens.includes(screen))
    .forEach(({ data, idKey, optionKey, valueKey }) => {
      const inputItems: InputItem[] = mapDataToInputItems(
        data,
        idKey,
        valueKey
      ).filter(
        ({ value }: InputItem) => !isUndefined(value) && !isEmpty(value)
      );

      listFilters[optionKey] = { multiSelect: true, value: inputItems };
    });

  if (screen === MobileSiftScreen.CUSTOMER_THREADS) {
    const customerStatus = data?.status;
    const statusfilter: SectionInputItem[] = Object.entries(customerStatus)
      .map(([key, value]) => ({
        title: key,
        data: (value as string[]).map((x) => ({
          id: `${key}-${x}`,
          value: startCase(camelCase(x)),
          selected: false,
        })),
      }))
      .filter(({ data }) => !isEmpty(data));

    sectionFilters[SectionFilterKeys.Status] = {
      multiSelect: true,
      value: statusfilter,
    };

    treeMappings.forEach(({ data, optionKey, root }) => {
      const reqData = convertToTreeInput(data, root);
      treeFilters[optionKey] = { multiSelect: true, value: reqData };
    });
  } else if (screen === MobileSiftScreen.ISSUE_THREADS) {
    const transactionType = data?.transactionType || [];
    const statusfilter: InputItem[] = transactionType
      .map((x) => ({
        id: x,
        value: startCase(camelCase(x)),
        selected: false,
      }))
      .filter(({ value }) => !isEmpty(value));

    listFilters[ListFilterKeys.IssueType] = {
      multiSelect: true,
      value: statusfilter,
    };
  }

  return {
    listFilter: listFilters,
    sectionFilter: sectionFilters,
    treeFilter: treeFilters,
  };
};
