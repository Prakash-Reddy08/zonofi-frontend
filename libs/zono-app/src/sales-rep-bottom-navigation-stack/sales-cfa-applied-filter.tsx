import { ScrollView } from 'react-native';
import { globalStyles } from '../styles';
import React from 'react';
import {
  InputItem,
  ListInputItemOptions,
  dispatch,
  getAppliedFilters,
  updateListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FilterChip } from '../common';

interface Props {
  openFilters: () => void;
}
export const SalesCfaAppliedFilter: React.FC<Props> = ({ openFilters }) => {
  const appliedFilters = useAppSelector(getAppliedFilters);

  const selectedSalesCfa = React.useMemo(
    () =>
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.salesCfa]?.filter(
          (x) => x.selected
        )) ||
      [],
    [appliedFilters?.listInputItem]
  );

  const allCfaList = React.useMemo(
    () =>
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.salesCfa]) ||
      [],
    [appliedFilters?.listInputItem]
  );

  const onClear = React.useCallback(
    (item: InputItem) => {
      const updatedCfaList = allCfaList.map((cfaItem) => {
        const updatedCfaItem = { ...cfaItem };

        if (updatedCfaItem.id === item.id) {
          updatedCfaItem.selected = false;
        }
        return updatedCfaItem;
      });

      dispatch(
        updateListInputItem({
          value: updatedCfaList,
          key: ListInputItemOptions.salesCfa,
        })
      );
    },
    [allCfaList]
  );

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {selectedSalesCfa.map((item, index) => (
        <FilterChip 
          key={index}
          filterText={item.value}
          onClear={() => onClear(item)}
          onPress={openFilters}
        />
      ))}
    </ScrollView>
  );
};
