import { CreateReturnData } from '@zonofi/seller-rtk-store';
import { ExpiredReturnType, NotExpiredReturnType } from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import { v4 as uuid } from 'uuid';

export const getGroupedReturnsData = (data: CreateReturnData[]) => {
  const checkDuplicate = (item: CreateReturnData) => {
    const filtered = data?.filter(
      (x) =>
        x.id !== item?.id && x.selectedBatch?.id === item?.selectedBatch?.id
    );
    const check = filtered.some(
      (x) => item?.status === x.status && item?.returnType === x.returnType
    );
    return check;
  };

  const groupedObj: Record<string, CreateReturnData[]> = {};

  data?.forEach((returnline: CreateReturnData) => {
    const mappingKey =
      returnline.productVariant.id && returnline.selectedBatch.id
        ? `${returnline.productVariant.id}-${returnline.selectedBatch.id}`
        : 'upload';

    const newReturLine = cloneDeep(returnline);
    newReturLine.id = newReturLine.id ?? uuid();

    if (groupedObj[mappingKey]) {
      groupedObj[mappingKey].push(newReturLine);
    } else {
      groupedObj[mappingKey] = [newReturLine];
    }
  });

  // sort each group in ASC order of returnOrderLineId
  Object.entries(groupedObj).forEach(([key, returnOrderLines]) => {
    groupedObj[key] = returnOrderLines.sort((a, b) => {
      if (a.returnOrderLineId && b.returnOrderLineId) {
        return a.returnOrderLineId - b.returnOrderLineId;
      }

      return 0;
    });
  });

  // In Group, mark each element for styling if grouping key !== 'upload' and grouped elements > 1
  Object.entries(groupedObj).forEach(([key, returnOrderLines]) => {
    if (key !== 'upload' && returnOrderLines.length > 1) {
      returnOrderLines[0].isParent = true;
      returnOrderLines[0].childCount = returnOrderLines.length - 1;
      returnOrderLines[0].childIds = [];

      returnOrderLines.forEach((line, index) => {
        if (index !== 0) {
          line.childIds?.push(line.id);
          line.isChild = true;
          if (index === returnOrderLines.length - 1) {
            line.isLastChild = true;
          }
          let isStatusDuplicate = checkDuplicate(line);
          isStatusDuplicate ? (line.error = 'Type is duplicate') : null;
        }
      });
    }
  });

  const newReturnLines = Object.values(groupedObj).flat();

  let currentParentIndex = 0;

  // add parentIndex to every child in a group;
  newReturnLines.forEach((line, index) => {
    if (line.isParent) {
      currentParentIndex = index;
    } else if (line.isChild) {
      line.parentIndex = currentParentIndex;
    }
  });

  return newReturnLines;
};

export const typeList = (category: string) => {
  const list =
    category === 'Expired'
      ? Object.entries(ExpiredReturnType)
      : Object.entries(NotExpiredReturnType);
  return list.map(([key, value]) => {
    return {
      id: value as string,
      mainText: key.replace(/([a-z])([A-Z])/g, '$1 $2'),
    };
  });
};

export const getReturnType = (type: string) => {
  const allTypes = [
    ...Object.entries(ExpiredReturnType),
    ...Object.entries(NotExpiredReturnType),
  ];
  const found = allTypes.find((x) => x[1] === type);
  if (found) return found[0].replace(/([a-z])([A-Z])/g, '$1 $2');
  return '-';
};

export const canAddChild = (
  item: CreateReturnData,
  data: CreateReturnData[]
) => {
  if (item.isChild || item.quantity <= 1 || !item.productVariant?.id) {
    return false;
  }
  if (!item.childIds) {
    return true;
  }

  const dataLookup = new Set(data.map((returnline) => returnline.id));

  return item.childIds.every((childId) => {
    const currentChildData = dataLookup.has(childId)
      ? data.find((returnline) => returnline.id === childId)
      : null;
    return currentChildData && currentChildData.quantity > 0;
  });
};

export const getReturnRowStyle = (line: CreateReturnData) => {
  const childStyle: React.CSSProperties = {
    borderLeft: '1px solid #BFC0C2',
    borderRight: '1px solid #BFC0C2',
  };

  const lastChildStyle: React.CSSProperties = {
    borderBottom: '1px solid #BFC0C2',
    ...childStyle,
  };

  const parentStyle: React.CSSProperties = {
    backgroundColor: 'rgba(68, 129, 180, 0.15)',
    borderTop: '1px solid #BFC0C2',
    ...childStyle,
  };

  if (line.isParent) return parentStyle;
  if (line.isLastChild) return lastChildStyle;
  if (line.isChild) return childStyle;

  return null;
};
