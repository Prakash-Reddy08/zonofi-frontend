import React, { ReactNode } from 'react';
import './search-with-filter.scss';
import { View } from '../../common';

interface SearchWithFilterProps {
  filterElement: ReactNode;
}

export const SearchWithFilter: React.FC<SearchWithFilterProps> = ({
  filterElement,
}) => {
  return (
    <View className="search-and-filter">
      <View className="search-and-filter-container">{filterElement}</View>
    </View>
  );
};
