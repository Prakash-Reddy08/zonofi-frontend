import _ from 'lodash';
import { useEffect, useState } from 'react';

interface Filter {
  key: string;
  value: string[];
}

export const useGetFilteredData = <T>(data: T[], filters: Filter[]) => {
  const [filteredData, setFilteredData] = useState<T[]>([]);

  useEffect(() => {
    if (data) {
      const temp = data.filter((item) => {
        const match = filters.reduce<boolean>((acc, filter) => {
          acc =
            acc &&
            (filter.value.length === 0 ||
              filter.value.includes(item[filter.key]));
          return acc;
        }, true);

        return match;
      });
      if (!_.isEqual(temp, filteredData)) {
        setFilteredData(temp);
      }
    }
  }, [filters, data, filteredData]);

  return { filteredData };
};
