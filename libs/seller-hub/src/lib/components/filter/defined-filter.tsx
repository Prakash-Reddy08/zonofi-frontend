import {
  FilterRoute,
  ListFilterKey,
  ListFilterOption,
} from '@zonofi/zono-money-store';
// import { PromotionTypes } from '../../constants';

export const DEFINED_FILTERS: Partial<
  Record<FilterRoute, Partial<Record<ListFilterKey, ListFilterOption>>>
> = {
  [FilterRoute.Product]: {
    // [ListFilterKey.Schemes]: {
    //   multiSelect: false,
    //   values: [
    //     {
    //       id: PromotionTypes.PRODUCT_DISCOUNT,
    //       label: 'Discount',
    //       isDefault: false,
    //       selected: false,
    //     },
    //     {
    //       id: PromotionTypes.BUYXGETY,
    //       label: 'Free Product',
    //       isDefault: false,
    //       selected: false,
    //     },
    //   ],
    // },
  },
};
