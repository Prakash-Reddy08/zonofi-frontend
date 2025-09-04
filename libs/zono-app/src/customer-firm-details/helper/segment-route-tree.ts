import { FolderItem, TreeFilterInputItem } from '@zonofi/seller-rtk-store';

interface TreeNode {
  id: string;
  value: string;
  selected: boolean;
  data?: TreeNode[];
}

export const buildGroupTree = (folders: FolderItem[]): TreeNode[] =>
  folders.map((folder) => {
    const children: TreeNode[] = [
      ...buildGroupTree(folder.subFolders),
      ...folder.customerGroups.map((cg) => ({
        id: cg.id,
        value: cg.name,
        selected: false,
      })),
    ];

    return {
      id: folder.id,
      value: folder.name,
      selected: false,
      ...(children.length > 0 ? { data: children } : {}),
    };
  });

export const collectSelectedGroupChild = (
  groups: TreeNode[],
): { id: string; value: string }[] => {
  const result: { id: string; value: string }[] = [];

  for (const item of groups) {
    if (item.selected) {
      result.push({ id: item.id, value: item.value });
    }

    if (item.data?.length) {
      result.push(...collectSelectedGroupChild(item.data));
    }
  }

  return result;
};

export const filterTreeBySearchKey = (
  groups: TreeFilterInputItem['value'],
  searchKey: string,
): TreeFilterInputItem['value'] => {
  return groups
    .map((item) => {
      if (item?.value?.toLowerCase().includes(searchKey?.toLowerCase())) {
        return item;
      }

      if (item?.data && item?.data?.length > 0) {
        const filteredChildren = filterTreeBySearchKey(item?.data, searchKey);
        if (filteredChildren?.length > 0) {
          return { ...item, data: filteredChildren };
        }
      }

      return null;
    })
    .filter(Boolean) as TreeFilterInputItem['value'];
};
