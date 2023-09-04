import { CreateReturnData } from '@zonofi/seller-rtk-store';
import { ExpiredReturnType, NotExpiredReturnType } from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import { v4 as uuid } from 'uuid';

export const getGroupedReturnsData = (data: CreateReturnData[]) => {
  const groupedObj: Record<
    string,
    { data: CreateReturnData; subRows: CreateReturnData[] }
  > = {};

  data?.forEach((returnline: CreateReturnData) => {
    const mappingKey =
      returnline.productVariant.id && returnline.selectedBatch.id
        ? `${returnline.productVariant.id}-${returnline.selectedBatch.id}`
        : uuid();

    const newChild = cloneDeep(returnline);
    newChild.id = uuid();

    if (groupedObj[mappingKey]) {
      newChild.isChild = true;
      groupedObj[mappingKey].subRows.splice(0, 0, newChild);
      groupedObj[mappingKey].data.childCount =
        (groupedObj[mappingKey].data.childCount ?? 0) + 1;
      groupedObj[mappingKey].data.childIds?.push(newChild.id);
    } else {
      newChild.isLastChild = true;
      newChild.isChild = true;
      groupedObj[mappingKey] = {
        data: cloneDeep(returnline),
        subRows: [newChild],
      };
      groupedObj[mappingKey].data.childCount = 1;
      groupedObj[mappingKey].data.isParent = true;
      groupedObj[mappingKey].data.childIds = [newChild.id];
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
          },
        ];
      }

      item.subRows[0].isParent = true;
      item.subRows[0].isChild = false;
      item.subRows[0].parentIndex =  null;
      item.subRows[0].isLastChild = false;
      item.subRows[0].childCount = item.data.childCount - 1;
      item.subRows[0].childIds = [
        ...item.data.childIds.filter((id: string) => id !== item.subRows[0].id),
      ];
      return item.subRows;
    }
  );

  let currentParentIndex = 0;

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
      const currentChildData = data.find((returnline) => returnline.id === id);

      if (currentChildData?.quantity) {
        qntySum += currentChildData?.quantity;
      }

      return qntySum;
    }, 0) ?? 0
  );
};

export const canAddChild = (
  item: CreateReturnData,
  data: CreateReturnData[]
) => {
  if (item.isChild || item.quantity <= 1 || !item.productVariant.id) {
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

export const getFilterReturnTypeList = (
  item: CreateReturnData,
  data: CreateReturnData[]
) => {
  if (!item.isChild && !item.isParent) {
    return typeList(item?.selectedBatch?.category);
  }
  let allChildIds = [];
  if (item.isParent) {
    allChildIds = item.childIds ?? [];
  } else {
    allChildIds = data[item.parentIndex as number].childIds ?? [];
  }
  const childIndexArr =
    allChildIds?.map((id) =>
      data.findIndex((returnLine) => returnLine.id === id)
    ) ?? [];
  const selectedReturnTypesIds = childIndexArr.map(
    (index) => data[index].returnType
  );
  const remainingReturnTypes: { id: string; mainText: string }[] = [];
  typeList(item?.selectedBatch?.category).forEach((currentType) => {
    if (!selectedReturnTypesIds.includes(currentType.id)) {
      remainingReturnTypes.push(currentType);
    }
  });

  if (item.isParent) {
    return remainingReturnTypes;
  }
  return remainingReturnTypes.filter(
    (returnTypes) =>
      returnTypes.id !== data[item.parentIndex as number]?.returnType
  );
};
