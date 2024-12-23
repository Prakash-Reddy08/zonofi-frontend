import { TreeInput } from '@zonofi/seller-rtk-store';
import { isNull, isUndefined } from 'lodash';

export const updateTreeData = (
  items: TreeInput[],
  targetId: string
): TreeInput[] => {
  return items?.map((item) => {
    if (item?.id === targetId) {
      // Only toggle 'selected' if the key exists on the item
      if ('selected' in item) {
        const checkSelected = item?.selected;
        return {
          ...item,
          selected: !checkSelected,
        };
      }
    }
    if (item?.TreeData?.length > 0) {
      return {
        ...item,
        TreeData: updateTreeData(item?.TreeData, targetId),
      };
    }

    return item;
  });
};

export const checkIfAnyItemSelected = (
  items: TreeInput[]
): { isSelected: boolean; totalSelectedCount: number } => {
  let totalSelectedCount = 0;
  let isSelected = false;

  const traverse = (items: TreeInput[]) => {
    for (const item of items) {
      if (item?.selected) {
        isSelected = true;
        totalSelectedCount++;
      }
      if (item?.TreeData && item?.TreeData.length > 0) {
        traverse(item?.TreeData);
      }
    }
  };

  if (!isUndefined(items) || !isNull(items)) {
    traverse(items);
  }
  return { isSelected, totalSelectedCount };
};
