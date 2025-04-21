import { camelCase, isEmpty, startCase } from 'lodash';
import {
  createListFiltersData,
  FiltersData,
  ListFilterKeys,
  Mappings,
  MobileSiftScreen,
  SectionFilterInput,
  SectionFilterKeys,
  SectionInputItem,
  TreeFilterInput,
  TreeFilterKeys,
  TreeInputData,
} from '../filter';
import {
  ThreadFilterResponse,
  ThreadFilterChannels,
  ThreadFilterFolder,
  ThreadStatusFilter,
  ThreadStatusFilterRequest,
  ThreadFilterChannel,
} from './model';
import { Channel } from '../channel';

export function handleConvertToTreeInput(input: ThreadFilterChannels) {
  const processFolder = (folder) => {
    const validChannels = folder?.channels.filter(
      (channel: Channel) => channel?.channelName
    );

    const validSubFolders = folder?.subFolders
      .map((subFolder: ThreadFilterFolder) => processFolder(subFolder))
      .filter((sub: ThreadFilterFolder) => sub !== null);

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

const convertChannelsToInput = (
  channels: ThreadFilterChannel[]
): TreeInputData[] => {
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
  folders: ThreadFilterFolder[],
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
  input: ThreadFilterChannels,
  root: string
): TreeInputData[] => {
  const { folders, rootChannels } = input;

  const folderData = convertFoldersToInput(folders, root);
  const channelData = convertChannelsToInput(rootChannels);

  return [...folderData, ...channelData];
};

export const handleStatusFilter = (
  status: ThreadStatusFilter,
  appliedStatus?: ThreadStatusFilterRequest
): SectionInputItem[] => {
  const applied: string[] = appliedStatus
    ? Object.entries(appliedStatus)
        .map(([key, value]) => (value as string[]).map((x) => `${key}-${x}`))
        .flatMap((el) => el)
    : [];

  const statusfilter: SectionInputItem[] = Object.entries(status)
    .map(([key, value]) => ({
      title: key,
      data: Object.entries(value).map(([status, count]) => ({
        id: `${key}-${status}`,
        value: `${startCase(camelCase(status))} (${count})`,
        selected: applied.includes(`${key}-${status}`),
      })),
    }))
    .filter(({ data }) => !isEmpty(data));
  return statusfilter;
};

interface ThreadsMapping extends Mappings<ThreadFilterResponse> {
  filterScreen: MobileSiftScreen[];
}

export const getThreadFilterItems = (
  data: ThreadFilterResponse,
  screen: MobileSiftScreen
): FiltersData => {
  const mappings: ThreadsMapping[] = [
    {
      dataKey: 'cfas',
      idKey: 'id',
      valueKey: 'name',
      filterKey: ListFilterKeys.Cfa,
      filterScreen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      dataKey: 'members',
      idKey: 'inviteId',
      valueKey: 'employeeName',
      filterKey: ListFilterKeys.TeamMembers,
      filterScreen: [
        MobileSiftScreen.CUSTOMER_THREADS,
        MobileSiftScreen.ISSUE_THREADS,
      ],
    },
    {
      dataKey: 'divisions',
      idKey: 'id',
      valueKey: 'name',
      filterKey: ListFilterKeys.Divisions,
      filterScreen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      dataKey: 'customers',
      idKey: 'inviteId',
      valueKey: 'name',
      filterKey: ListFilterKeys.Customers,
      filterScreen: [MobileSiftScreen.ISSUE_THREADS],
    },
    {
      dataKey: 'transactionType',
      idKey: '',
      valueKey: '',
      filterKey: ListFilterKeys.IssueType,
      filterScreen: [MobileSiftScreen.ISSUE_THREADS],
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

  const screenMappings = mappings
    .filter(({ filterScreen }) => filterScreen.includes(screen))
    .map(
      ({ filterScreen, ...mapping }) =>
        mapping as Mappings<ThreadFilterResponse>
    );
  const listFilter = createListFiltersData(data, screenMappings) || {};
  const sectionFilter: Partial<SectionFilterInput> = {};
  const treeFilter: Partial<TreeFilterInput> = {};

  if (screen === MobileSiftScreen.CUSTOMER_THREADS) {
    const customerThreadsStatus = data?.statusFilter;
    const statusfilter = customerThreadsStatus
      ? handleStatusFilter(customerThreadsStatus)
      : [];
    const { customerStatus, type, whatsapp } = data;
    const otherFilters = { type, customerStatus, whatsapp };
    const otherFiltersData: SectionInputItem[] = Object.entries(
      otherFilters
    ).map(([key, value]) => ({
      title: startCase(camelCase(key)),
      data: Object.keys(value || {}).map((item) => ({
        id: item,
        value: item,
        selected: false,
      })),
    }));

    sectionFilter[SectionFilterKeys.Status] = {
      multiSelect: true,
      value: statusfilter,
    };
    sectionFilter[SectionFilterKeys.Other] = {
      multiSelect: true,
      value: otherFiltersData,
    };

    treeMappings.forEach(({ data, optionKey, root }) => {
      if (data) {
        const reqData = convertToTreeInput(data, root);
        treeFilter[optionKey] = { applyParent: false, value: reqData };
      }
    });
  }

  return { listFilter, sectionFilter, treeFilter };
};
