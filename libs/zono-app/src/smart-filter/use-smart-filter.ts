import {
  ArithmeticOperatorInputOptions,
  BooleanFilterKeys,
  BooleanInputItemOptions,
  FiltersData,
  InputItem,
  ListFilterInput,
  ListFilterKeys,
  ListInputItemOptions,
  MobileSiftScreen,
  Operator,
  StringInputItemOptions,
  TreeInputItemOptions,
  addBooleanInputItem,
  addListInputItems,
  addOperationInputItem,
  addSearchListInputItems,
  addStringInputItems,
  addTreeInputItems,
  dispatch,
  getWorkspace,
  updateInitialSortField,
  updateMobileFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  DEFAULT_DATE_RANGE_MAP,
  LIST_FILTERS_MAP,
  SORT_FILTERS,
  SortField,
} from '../constants';
import { useCallback } from 'react';

export const useSmartFilter = () => {
  const workspace = useAppSelector(getWorkspace);
  const linkedWorkspaceData: InputItem[] =
    workspace?.principal?.length > 1
      ? workspace?.principal?.map((principal) => ({
          id: principal?.principalWorkspaceId,
          value: principal?.spaceName,
          selected: false,
          eitherOr: true,
        }))
      : [
          {
            id: workspace?.principal?.[0]?.principalWorkspaceId,
            value: workspace?.principal?.[0]?.spaceName,
            selected: true,
            eitherOr: true,
          },
        ];

  // Object literals to store repetitive data using the enum values as keys
  const statusOptions = {
    [ListInputItemOptions.principal]: linkedWorkspaceData,
    [ListInputItemOptions.status]: [
      { id: 'P', value: 'Success' },
      { id: 'F', value: 'Failed' },
      { id: 'N', value: 'Cancelled' },
    ],
    [ListInputItemOptions.activeStatus]: [
      { id: 'ACTIVE', value: 'Active', eitherOr: true },
      { id: 'INACTIVE', value: 'Inactive', eitherOr: true },
    ],
    [ListInputItemOptions.cfaStatus]: [
      { id: 'Unlocked', value: 'Unlocked', eitherOr: true },
      { id: 'Locked', value: 'Locked', eitherOr: true },
    ],
    [ListInputItemOptions.onboardingStatus]: [
      { id: 'NotInvited', value: 'Not Invited', eitherOr: true },
      { id: 'Invited', value: 'Invited', eitherOr: true },
      { id: 'Accepted', value: 'Accepted', eitherOr: true },
    ],
    [ListInputItemOptions.schemeActiveStatus]: [
      { id: 'ACTIVE', value: 'Active', eitherOr: true },
      { id: 'EXPIRED', value: 'Expired', eitherOr: true },
      { id: 'COMING_SOON', value: 'Coming Soon', eitherOr: true },
    ],
    [ListInputItemOptions.schemeType]: [
      { id: 'buy_x_get_y_free', value: 'Free Product', eitherOr: false },
      { id: 'product_discount', value: 'Offer', eitherOr: false },
    ],
    [ListInputItemOptions.cfaInventory]: [
      { id: 'Low', value: 'Low', eitherOr: true },
      { id: 'Medium', value: 'Medium', eitherOr: true },
      { id: 'High', value: 'High', eitherOr: true },
    ],
    [ListInputItemOptions.stockLevel]: [
      { id: 'UnderStock', value: 'Under Stock', eitherOr: true },
      { id: 'OverStock', value: 'Over Stock', eitherOr: true },
      { id: 'Available', value: 'Available', eitherOr: true },
    ],
    [ListInputItemOptions.invoice]: [
      { id: 'invoiced', value: 'Invoiced', eitherOr: true },
      {
        id: 'notInvoiced',
        value: 'Not Invoiced',
        eitherOr: true,
      },
    ],
    [ListInputItemOptions.scheme]: [
      { id: 'Applied', value: 'Applied', eitherOr: true },
      {
        id: 'NotApplied',
        value: 'Not Applied',
        eitherOr: true,
      },
    ],
    [ListInputItemOptions.ledgerTransactionType]: [
      { id: 'INV', value: 'Purchase Invoice' },
      {
        id: 'PYMNT',
        value: 'Payment Transaction',
      },
      {
        id: 'CN',
        value: 'Credit Note',
      },
      {
        id: 'DN',
        value: 'Debit Note',
      },
    ],
    [ListInputItemOptions.invoiceStatus]: [
      { id: '', value: 'All', selected: true, eitherOr: true },
      { id: 'PD', value: 'Paid', selected: false, eitherOr: true },
      {
        id: 'P',
        value: 'Pending',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'PP',
        value: 'Partially paid',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'C',
        value: 'Cancelled',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'OD',
        value: 'Over due',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'UD',
        value: 'Un Paid',
        selected: false,
        eitherOr: true,
      },
    ],
    [ListInputItemOptions.paymentStatus]: [
      { id: 'P', value: 'Paid', selected: false },
      { id: 'F', value: 'Failed', selected: false },

      {
        id: 'C',
        value: 'Created',
        selected: false,
      },
      {
        id: 'CNF',
        value: 'Confirmed',
        selected: false,
      },
      {
        id: 'N',
        value: 'Cancelled',
        selected: false,
      },
    ],
    [ListInputItemOptions.customerStatus]: [
      {
        id: 'Unlocked',
        value: 'Unlocked',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'Locked',
        value: 'Locked',
        selected: false,
        eitherOr: true,
      },
    ],
    [ListInputItemOptions.importSource]: [
      {
        id: 'manual',
        value: 'Manual Order',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'upload',
        value: 'Upload Order',
        selected: false,
        eitherOr: true,
      },
      {
        id: 'whatsapp',
        value: 'WhatsApp Order',
        selected: false,
        eitherOr: true,
      },
    ],
  };

  const initializeListInputItemOptions = (
    listInputItemOptions: ListInputItemOptions[]
  ) => {
    // Helper function to add input items
    const addInputItems = (key, inputItems) => {
      dispatch(addListInputItems({ key, inputItems }));
    };

    listInputItemOptions?.forEach((option) => {
      if (option in statusOptions) {
        addInputItems(option, statusOptions[option]);
      }
    });
  };

  const initializeTreeInputItemOptions = (
    treeInputItemOptions: TreeInputItemOptions[]
  ) => {
    // Helper function to add input items
    const addInputItems = (key, inputItems) => {
      dispatch(addTreeInputItems({ key, inputItems }));
    };

    treeInputItemOptions?.forEach((option) => {
      if (option in statusOptions) {
        addInputItems(option, statusOptions[option]);
      }
    });
  };

  const initializeSearchListInputItemOptions = (
    listInputItemOptions: ListInputItemOptions[]
  ) => {
    listInputItemOptions?.forEach((x) => {
      dispatch(
        addSearchListInputItems({
          value: {
            searchTerm: '',
            listInputItem: x in statusOptions ? statusOptions[x] : [],
          },
          key: x,
        })
      );
    });
  };

  const intializeStringInputItemOptions = (
    stringInputItemOptions: StringInputItemOptions[]
  ) => {
    stringInputItemOptions?.forEach((x) => {
      dispatch(
        addStringInputItems({
          key: x,
          value: '',
        })
      );
    });
  };

  const intializeArithmeticInputItemOptions = (
    arithmeticInputItemOptions: ArithmeticOperatorInputOptions[]
  ) => {
    arithmeticInputItemOptions?.forEach((x) => {
      dispatch(
        addOperationInputItem({
          key: x,
          operator: Operator.less_than,
          value: 0,
        })
      );
    });
  };

  const initializeBooleanInputItemOptions = (
    booleanInputItemOptions: BooleanInputItemOptions[]
  ) => {
    booleanInputItemOptions.forEach((x) => {
      dispatch(
        addBooleanInputItem({
          key: x,
          value: false,
        })
      );
    });
  };

  const initializeSelectedSort = (sortValue: SortField) => {
    // dispatch(updateSortField(sortValue));
    // dispatch(updateAppliedFilters());
    dispatch(updateInitialSortField(sortValue));
  };

  const initalizeAllFilterOptions = (
    listInputItemOptions: ListInputItemOptions[],
    searchListInputItemOptions: ListInputItemOptions[],
    stringInputItemOptions: StringInputItemOptions[],
    arithmeticInputItemOptions: ArithmeticOperatorInputOptions[],
    booleanInputItemOptions: BooleanInputItemOptions[],
    initialSortField: SortField,
    treeInputItemOptions?: TreeInputItemOptions[]
  ) => {
    listInputItemOptions &&
      initializeListInputItemOptions(listInputItemOptions);
    searchListInputItemOptions &&
      initializeSearchListInputItemOptions(searchListInputItemOptions);
    stringInputItemOptions &&
      intializeStringInputItemOptions(stringInputItemOptions);
    arithmeticInputItemOptions &&
      intializeArithmeticInputItemOptions(arithmeticInputItemOptions);
    booleanInputItemOptions &&
      initializeBooleanInputItemOptions(booleanInputItemOptions);
    initialSortField && initializeSelectedSort(initialSortField);
    treeInputItemOptions &&
      initializeTreeInputItemOptions(treeInputItemOptions);
  };

  return {
    initalizeAllFilterOptions,
    initializeBooleanInputItemOptions,
    initializeListInputItemOptions,
    initializeSearchListInputItemOptions,
    intializeStringInputItemOptions,
    intializeArithmeticInputItemOptions,
    initializeSelectedSort,
  };
};

export interface InitializeFiltersInput {
  booleanFilterFields?: BooleanFilterKeys[];
  listFilterFields?: ListFilterKeys[];
}

export const useFilter = (screen: MobileSiftScreen) => {
  const initializeFilters = useCallback(
    ({
      booleanFilterFields = [],
      listFilterFields = [],
    }: InitializeFiltersInput) => {
      try {
        const initialFilterState: FiltersData = {};
        if (booleanFilterFields.length) {
          const booleanFilter = Object.fromEntries(
            booleanFilterFields.map((x) => [x, false])
          );
          initialFilterState.booleanFilter = booleanFilter;
        }
        if (listFilterFields.length) {
          const listFilter = Object.fromEntries(
            listFilterFields.map((item) => [item, LIST_FILTERS_MAP?.[item]])
          ) as Partial<ListFilterInput>;
          initialFilterState.listFilter = listFilter;
        }
        const sortFilter = SORT_FILTERS[screen];
        if (sortFilter) {
          initialFilterState.sortFilter = sortFilter;
        }
        const dateRange = DEFAULT_DATE_RANGE_MAP[screen];
        if (dateRange) {
          initialFilterState.dateRange = {
            ...dateRange,
            defaultRange: dateRange,
          };
        }
        dispatch(
          updateMobileFiltersByScreen({
            screen,
            filter: initialFilterState,
          })
        );
      } catch (error) {
        console.log(error);
      }
    },
    [screen]
  );

  return { initializeFilters };
};
