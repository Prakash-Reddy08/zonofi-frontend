import { useEffect, useState } from 'react';

export interface SearchDataItem {
  matchKeys: string[];
}

export const useGetSearchedData = <T extends SearchDataItem>(
  data: T[],
  searchKey: string
) => {
  const [searchedData, setSearchedData] = useState<T[]>([]);

  useEffect(() => {
    if (searchKey?.length > 2) {
      const searchTerm = searchKey?.trim()?.toLowerCase();
      const temp = data?.filter((item) =>
        item.matchKeys?.some((key) => key?.toLowerCase().includes(searchTerm))
      );
      setSearchedData(temp);
    } else {
      setSearchedData([]);
    }
  }, [searchKey, data]);

  return { searchedData };
};
