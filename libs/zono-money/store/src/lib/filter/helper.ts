import { TreeFilterKeys, TreeFilterMap, TreeInputData } from '../filter';
import { CustomerFiltersResponse } from '../customer/customer-model';

const traverseTreeData = (data: any[]): TreeInputData[] =>
  data.map(({ id, name, subFolders = [], customerGroups = [] }) => ({
    id,
    label: name,
    selected: false,
    ...(subFolders?.length || customerGroups?.length
      ? {
          data: [
            ...traverseTreeData(subFolders),
            ...customerGroups?.map((g: any) => ({
              id: g.id,
              label: g.name,
              selected: false,
            })),
          ],
        }
      : {}),
  }));

export const getTreeMappingFilters = (data: CustomerFiltersResponse) => {
  const treeMappings = [
    {
      data: data?.routes,
      optionKey: TreeFilterKeys.Routes,
    },
    {
      data: data?.customerSegment,
      optionKey: TreeFilterKeys.Segments,
    },
    {
      data: data?.dynamicSegment,
      optionKey: TreeFilterKeys.DynamicSegments,
    },
    {
      data: data?.customerLifeCycleGroups,
      optionKey: TreeFilterKeys.CustomerLifeCycle,
    },
  ];

  const treeFilter: Partial<TreeFilterMap> = {};
  treeMappings.forEach(({ data, optionKey }) => {
    if (data?.length) {
      const reqData = traverseTreeData(data);
      const value =
        reqData.length === 1 && reqData[0]?.data ? reqData[0]?.data : reqData;

      treeFilter[optionKey] = {
        applyParent: false,
        value,
      };
    }
  });

  return { treeFilter };
};

export const collectSelectedTreeValueIds = (
  tree: TreeInputData[],
  result: string[] = []
): string[] => {
  tree.forEach((value) => {
    if (!value.data?.length && value.selected) {
      result.push(value.id);
    }
    if (value.data?.length) {
      collectSelectedTreeValueIds(value.data, result);
    }
  });

  return result;
};

export const resetTreeSelection = (tree: TreeInputData[]): TreeInputData[] => {
  return tree.map((value) => ({
    ...value,
    selected: value.isDefault ?? false,
    data: value.data ? resetTreeSelection(value.data) : [],
  }));
};

export const buildTreeValueMap = (
  tree: TreeInputData[],
  valuePath: Record<string, string> = {},
  parentPath = ''
) => {
  tree.forEach((value) => {
    const currentPath = parentPath
      ? `${parentPath}#${value.label}`
      : value.label;

    if (!value.data?.length) {
      valuePath[value.id] = currentPath;
    }
    if (value.data?.length) {
      buildTreeValueMap(value.data, valuePath, currentPath);
    }
  });

  return valuePath;
};
