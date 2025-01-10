import {
  AppliedFiltersData,
  AppliedListFilterItem,
  AppliedSectionFilterItem,
  AppliedTreeFilterItem,
  BooleanFilterKeys,
  FiltersData,
  ListAppliedItem,
  ListFilterKeys,
  SectionFilterKeys,
  TreeFilterKeys,
  TreeInputData,
} from '../model';

const getTreeSelected = (inputData: TreeInputData[]): ListAppliedItem[] => {
  const selectedItem: ListAppliedItem[] = [];
  inputData.forEach(({ selected, data, id, value }) => {
    if (data) {
      const selectedChildren = getTreeSelected(data);
      selectedItem.push(...selectedChildren);
    } else if (selected) {
      selectedItem.push({ id, value });
    }
  });
  return selectedItem;
};

export const applySelectedFilters = (
  filters: FiltersData
): AppliedFiltersData => {
  const {
    booleanFilter = {},
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = filters;
  const appliedBoolean: BooleanFilterKeys[] = [];
  const appliedList: Partial<AppliedListFilterItem> = {};
  const appliedSection: Partial<AppliedSectionFilterItem> = {};
  const appliedTree: Partial<AppliedTreeFilterItem> = {};

  for (const item in booleanFilter) {
    const filterKey = item as BooleanFilterKeys;
    if (booleanFilter[filterKey]) {
      appliedBoolean.push(filterKey);
    }
  }

  for (const item in listFilter) {
    const filterKey = item as ListFilterKeys;
    const listFilterItems = listFilter?.[filterKey]?.value || [];
    const selectedItems = listFilterItems.filter((x) => x.selected);
    appliedList[filterKey] = selectedItems.map(({ id, value }) => ({
      id,
      value,
    }));
  }

  for (const item in sectionFilter) {
    const filterKey = item as SectionFilterKeys;
    const sectionFilterItems = (sectionFilter?.[filterKey]?.value || [])
      .map(({ title, data }) => data.map((x) => ({ ...x, title })))
      .flatMap((x) => x);
    const selectedItems = sectionFilterItems.filter((x) => x.selected);
    appliedSection[filterKey] = selectedItems.map(
      ({ id, value, title: section }) => ({
        id,
        value,
        section,
      })
    );
  }

  for (const item in treeFilter) {
    const filterKey = item as TreeFilterKeys;
    const treeFilterItem = treeFilter?.[filterKey]?.value || [];
    const selectedItems = getTreeSelected(treeFilterItem);
    appliedTree[filterKey] = selectedItems;
  }

  return {
    booleanFilter: appliedBoolean,
    listFilter: appliedList,
    sectionFilter: appliedSection,
    treeFilter: appliedTree,
  };
};
