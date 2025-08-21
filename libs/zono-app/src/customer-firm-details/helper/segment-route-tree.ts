import { FolderItem } from '@zonofi/seller-rtk-store';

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
  groups: TreeNode[]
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
