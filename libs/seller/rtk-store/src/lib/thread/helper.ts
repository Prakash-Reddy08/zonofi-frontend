import { camelCase, isEmpty, startCase } from 'lodash';
import {
  createFiltersData,
  FiltersData,
  InputItem,
  ListFilterKeys,
  Mappings,
  MobileSiftScreen,
  SectionFilterKeys,
  SectionInputItem,
  TreeFilterKeys,
  TreeInputData,
} from '../filter';
import {
  GetThreadFiltersResponse,
  CustomerThreadTreeTypeFilter,
  FilterFolder,
} from './model';
import { Channel } from '../channel';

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

interface ThreadsMapping extends Mappings<GetThreadFiltersResponse> {
  filterScreen: MobileSiftScreen[];
}

export const getThreadFilterItems = (
  data: GetThreadFiltersResponse,
  screen: MobileSiftScreen
): FiltersData => {
  const mappings: ThreadsMapping[] = [
    {
      dataKey: 'cfas',
      idKey: 'id',
      valueKey: 'name',
      filterType: 'list',
      filterKey: ListFilterKeys.Cfa,
      filterScreen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      dataKey: 'members',
      idKey: 'inviteId',
      valueKey: 'employeeName',
      filterType: 'list',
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
      filterType: 'list',
      filterKey: ListFilterKeys.Divisions,
      filterScreen: [MobileSiftScreen.CUSTOMER_THREADS],
    },
    {
      dataKey: 'customers',
      idKey: 'inviteId',
      valueKey: 'name',
      filterType: 'list',
      filterKey: ListFilterKeys.Customers,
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
        mapping as Mappings<GetThreadFiltersResponse>
    );
  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = createFiltersData(data, screenMappings);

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

    sectionFilter[SectionFilterKeys.Status] = {
      multiSelect: true,
      value: statusfilter,
    };

    treeMappings.forEach(({ data, optionKey, root }) => {
      const reqData = convertToTreeInput(data, root);
      treeFilter[optionKey] = { multiSelect: true, value: reqData };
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

    listFilter[ListFilterKeys.IssueType] = {
      multiSelect: true,
      value: statusfilter,
    };
  }

  return { listFilter, sectionFilter, treeFilter };
};
