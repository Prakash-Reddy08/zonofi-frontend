import _ from 'lodash';
import React from 'react';
import { ImportSourceEnum } from '../types';

export interface POLinesGroup<T> {
  id: string;
  name: string;
  subRows: T[];
  splitBy: string;
  refOrderNumber?: string;
  status?: string;
  orderId?: number;
}

export const useGroupPoData = <T>(data: T[], importSource: string) => {
  const [polines, setPolines] = React.useState<POLinesGroup<T>[]>([]);

  const getGroupedPoFileData = (lines: T[], seg: string) => {
    let key: string, id: string | number, name: string;
    switch (seg) {
      case 'CFA':
        key = 'CFA';
        id = 'CFAId';
        name = 'CFA';
        break;
      case 'cfa':
        key = 'cfa';
        id = 'cfa';
        name = 'cfa';
        break;
      case 'DIV':
        key = 'divisionName';
        id = 'divisionId';
        name = 'divisionName';
        break;
      case 'TBD':
        key = 'TBD';
        id = 'divisionId';
        name = 'To Be Added';
        break;
      default:
        return [];
    }

    const temp = lines.reduce<{
      [key: string]: POLinesGroup<T>;
    }>((acc, x, currentIndex) => {
      if (!acc[x[key]]) {
        acc[x[key]] = {
          id: seg === 'TBD' ? currentIndex.toString() : x[id],
          name: x[name] ?? 'To Be Added',
          subRows: [],
          splitBy: seg.toUpperCase(),
          refOrderNumber: x['refOrderNumber'] || '-',
          status: x['status'] || '-',
          orderId: x['orderId'],
        };
      }
      acc[x[key]].subRows.push(x);
      return acc;
    }, {});

    return Object.values(temp);
  };

  React.useEffect(() => {
    const divisionGroup: T[] = [],
      cfaGroup: T[] = [],
      discardedGroup: T[] = [];

    data?.forEach((x) => {
      const isCFAValid =
        (!_.isNil(x['CFAId']) && !_.isEmpty(x['CFAId'])) ||
        (!_.isNil(x['CFA']) && !_.isEmpty(x['CFA'])) ||
        (!_.isNil(x['cfa']) && !_.isEmpty(x['cfa']));

      const isDivisionValid =
        (!_.isNil(x['divisionId']) && !_.isEmpty(x['divisionId'])) ||
        (_.isNil(x['divisionName']) && !_.isEmpty(x['divisionName']));

      if (isCFAValid) {
        cfaGroup.push(x);
      } else if (isDivisionValid) {
        divisionGroup.push(x);
      } else {
        discardedGroup.push(x);
      }
    });

    const cfaGroupedData = getGroupedPoFileData(
      cfaGroup,
      importSource === ImportSourceEnum.MANUAL ? 'CFA' : 'cfa'
    ).map((x) => {
      return {
        ...x,
        split: 'CFA',
      };
    });

    const divisionGroupedData = getGroupedPoFileData(divisionGroup, 'DIV').map(
      (x) => {
        return { ...x, split: 'DIV' };
      }
    );

    const discardedGroupData = getGroupedPoFileData(discardedGroup, 'TBD').map(
      (x) => {
        return { ...x, split: 'TBD' };
      }
    );
    setPolines([
      ...cfaGroupedData,
      ...divisionGroupedData,
      ...discardedGroupData,
    ]);
  }, [data, importSource]);

  return { polines };
};
