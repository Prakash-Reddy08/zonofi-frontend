import { CreateReturnData } from '@zonofi/seller-rtk-store';
import { ExpiredReturnType, NotExpiredReturnType } from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import { v4 as uuid } from 'uuid';

const childStyle: React.CSSProperties = {
  borderLeft: '1px solid #BFC0C2',
  borderRight: '1px solid #BFC0C2',
  // borderRadius: '4px',
};

const lastChildStyle: React.CSSProperties = {
  borderBottom: '1px solid #BFC0C2',
  ...childStyle,
  // borderRadius: '4px',
};

const parentStyle: React.CSSProperties = {
  backgroundColor: 'rgba(68, 129, 180, 0.15)',
  // borderRadius: '4px',
  borderTop: '1px solid #BFC0C2',
  ...childStyle,
};

export const getGroupedReturnsData = (data: CreateReturnData[]) => {
  const groupedObj: any = {};

  data?.forEach((returnline: CreateReturnData) => {
    let mappingKey = '';
    if (!returnline.productVariant.id || !returnline.selectedBatch.id) {
      mappingKey = uuid();
    } else {
      mappingKey = `${returnline.productVariant.id}-${returnline.selectedBatch.id}`;
    }

    const newChild = cloneDeep(returnline);
    newChild.id = uuid();

    if (groupedObj[mappingKey]) {
      newChild.isChild = true;
      newChild.style = childStyle;
      groupedObj[mappingKey].subRows.splice(0, 0, newChild);
      groupedObj[mappingKey].data.quantity += returnline.quantity;
      groupedObj[mappingKey].data.childCount += 1;
    } else {
      newChild.isLastChild = true;
      newChild.isChild = true;
      newChild.style = lastChildStyle;
      groupedObj[mappingKey] = {};
      groupedObj[mappingKey].subRows = [newChild];
      groupedObj[mappingKey].data = cloneDeep(returnline);
      groupedObj[mappingKey].data.childCount = 1;
      groupedObj[mappingKey].data.isParent = true;
      groupedObj[mappingKey].data.style = parentStyle;
      groupedObj[mappingKey].data.comment = [];
    }
  });

  const newReturnLines: CreateReturnData[] = Object.values(groupedObj).flatMap(
    (item: any) => {
      if (item.data.childCount === 1) {
        return [
          {
            ...item.subRows[0],
            isChild: false,
            parentIndex: null,
            isLastChild: false,
            style: null,
          },
        ];
      }
      return [item.data, ...item.subRows];
    }
  );

  let currentParentIndex = 0;

  for (let i = 0; i < newReturnLines.length; i++) {
    if (newReturnLines[i].isParent) {
      currentParentIndex = i;
      if (i + 1 < newReturnLines.length && newReturnLines[i + 1].isParent) {
        newReturnLines[i].isParent = false;
        currentParentIndex = i + 1;
      }
      if (i === newReturnLines.length - 1) {
        newReturnLines[i].isParent = false;
      }
    } else if (newReturnLines[i].isChild) {
      newReturnLines[i].parentIndex = currentParentIndex;
    }
  }

  return newReturnLines;
};

export const typeList = (category: string) => {
  const list =
    category === 'expired'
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

export const getChildQntySum = (
  item: CreateReturnData,
  data: CreateReturnData[]
) => {
  return (
    item.childIds?.reduce((qntySum, id) => {
      const currentChildData = data.find(
        (returnline) => returnline.id === id
      );

      if (currentChildData?.quantity) {
        qntySum += currentChildData?.quantity;
      }

      return qntySum;
    }, 0) ?? 0
  );
};

export const canAddChild = (item: CreateReturnData, data: CreateReturnData[]) => {
  if (item.isChild || item.quantity <= 0) return false;

  if (item.childIds && item.childIds.length > 0) {
    for (let i = 0; i < item.childIds.length; i++) {
      const currentChildData = data.find(
        (returnline) => returnline.id === item?.childIds?.[i]
      );
      if (currentChildData && currentChildData.quantity <= 0) return false;
    }
  }

  return true;
};