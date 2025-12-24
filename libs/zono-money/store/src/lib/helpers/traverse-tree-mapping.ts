import { CustomerFiltersResponse } from '../customer';
import { TreeFilterKeys, TreeFilterMap, TreeInputData } from '../filter';

const traverseGroupData = (data: any[]): TreeInputData[] =>
  data.map(({ id, name, subFolders = [], customerGroups = [] }) => ({
    id,
    label: name,
    selected: false,
    ...(subFolders?.length || customerGroups?.length
      ? {
          data: [
            ...traverseGroupData(subFolders),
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
      const reqData = traverseGroupData(data);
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
