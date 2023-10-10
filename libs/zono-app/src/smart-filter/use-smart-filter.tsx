import {
  ArithmeticOperatorInputOptions,
  BooleanInputItemOptions,
  ListInputItemOptions,
  Operator,
  StringInputItemOptions,
  addBooleanInputItem,
  addListInputItems,
  addOperationInputItem,
  addStringInputItems,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyFilterAllStatesQuery,
  useLazyFilterCollectionListQuery,
  useLazyFilterCustomerListQuery,
  useLazyFilterHierarchyListQuery,
  useLazyFilterTeamMembersListQuery,
} from '@zonofi/seller-rtk-store';

export const useSmartFilter = () => {
  const [customersList] = useLazyFilterCustomerListQuery();
  const [hierarchyRoutesList] = useLazyFilterHierarchyListQuery();
  const [teamMemberList] = useLazyFilterTeamMembersListQuery();
  const [statesList] = useLazyFilterAllStatesQuery();
  const [collectionList] = useLazyFilterCollectionListQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const initializeListInputItemOptions = (
    workspaceId: string,
    listInputItemOptions: ListInputItemOptions[]
  ) => {
    // Helper function to add input items
    const addInputItems = (key, inputItems) => {
      dispatch(addListInputItems({ key, inputItems }));
    };

    // Object literals to store repetitive data using the enum values as keys
    const statusOptions = {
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
      [ListInputItemOptions.customerStatus]: [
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
    };

    listInputItemOptions?.forEach((option) => {
      switch (option) {
        case ListInputItemOptions.customers:
          if (workspaceId) customersList(workspaceId);
          break;
        case ListInputItemOptions.groups:
        case ListInputItemOptions.routes:
          if (workspaceId) hierarchyRoutesList(workspaceId);
          break;
        case ListInputItemOptions.teamMembers:
          if (workspaceId) teamMemberList(workspaceId);
          break;
        case ListInputItemOptions.states:
          statesList();
          break;
        case ListInputItemOptions.collections:
          if (selectedPrincipal) {
            collectionList({
              sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            });
          }
          break;
        default:
          // For other options, check if the option exists in the statusOptions
          if (option in statusOptions) {
            addInputItems(option, statusOptions[option]);
          }
          break;
      }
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

  const initalizeAllFilterOptions = (
    workspaceId: string,
    listInputItemOptions: ListInputItemOptions[],
    stringInputItemOptions: StringInputItemOptions[],
    arithmeticInputItemOptions: ArithmeticOperatorInputOptions[],
    booleanInputItemOptions: BooleanInputItemOptions[]
  ) => {
    listInputItemOptions &&
      initializeListInputItemOptions(workspaceId, listInputItemOptions);
    stringInputItemOptions &&
      intializeStringInputItemOptions(stringInputItemOptions);
    arithmeticInputItemOptions &&
      intializeArithmeticInputItemOptions(arithmeticInputItemOptions);
    booleanInputItemOptions &&
      initializeBooleanInputItemOptions(booleanInputItemOptions);
  };

  return {
    initalizeAllFilterOptions,
    initializeBooleanInputItemOptions,
    initializeListInputItemOptions,
    intializeStringInputItemOptions,
    intializeArithmeticInputItemOptions,
  };
};
