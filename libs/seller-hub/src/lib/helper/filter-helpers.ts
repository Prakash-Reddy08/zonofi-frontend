import { AppliedFilters } from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

export const hasAppliedFilters = (appliedFilters: AppliedFilters) => {
  return Object.values(appliedFilters).some((x) => !isEmpty(x));
};
