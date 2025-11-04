import {
  FilterRoute,
  getAppliedFilters,
  useAppSelector,
} from '@zonofi/zono-money-store';
import React from 'react';
import { ReactComponent as FilterIcon } from '@zonofi/svg-icons/filter-icon.svg';
import { hasAppliedFilters } from './helpers';

export interface FilterButtonProps {
  route: FilterRoute;
}

export const FilterButton: React.FC<FilterButtonProps> = ({ route }) => {
  const appliedFilters = useAppSelector(getAppliedFilters(route));
  const hasApplied = hasAppliedFilters(appliedFilters);
  return (
    <div className="filter-button">
      <FilterIcon color="#ffffff" />
      {hasApplied && <div className="red-dot" />}
    </div>
  );
};
