import { TreeInput } from '@zonofi/seller-rtk-store';

export const getSelectedPaths = (
  data: TreeInput[],
  parentPath = ''
): string[] => {
  const results: string[] = [];

  data.forEach((item) => {
    const currentPath = parentPath ? `${parentPath}#${item.value}` : item.value;

    if (item.selected && (!item.TreeData || item.TreeData.length === 0)) {
      results.push(currentPath);
    }

    if (item.TreeData && item.TreeData.length > 0) {
      results.push(...getSelectedPaths(item.TreeData, currentPath));
    }
  });

  return results;
};
