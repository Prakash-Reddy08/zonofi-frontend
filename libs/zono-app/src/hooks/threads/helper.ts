import {
  FilterInputs,
  getSelectedFilterIds,
  getSelectedTreeFilterValues,
  ListInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';

const getStatusFilterKeys = (status: string[], key: string): string[] =>
  status
    .filter((value) => value.toLowerCase().includes(key))
    .map((item) => item.split(' ')?.[1]) || [];

// Payload builder for customer thread
const buildCustomerThreadPayload = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const cfas = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadStatus
  );
  const divisions = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );

  const routes = getSelectedTreeFilterValues(
    appliedFilters,
    TreeInputItemOptions.threadRoutes
  );

  const segments = getSelectedTreeFilterValues(
    appliedFilters,
    TreeInputItemOptions.threadSegments
  );

  return {
    channelType: 'C',
    teamMemberIds: teamMember,
    divisionIds: divisions,
    cfaIds: cfas,
    status: {
      campaign: getStatusFilterKeys(status, 'campaign'),
      dispatch: getStatusFilterKeys(status, 'dispatch'),
      invoice: getStatusFilterKeys(status, 'invoice'),
      order: getStatusFilterKeys(status, 'order'),
      payment: getStatusFilterKeys(status, 'payment'),
      priceList: getStatusFilterKeys(status, 'priceList'),
    },
    channelIds: [...routes, ...segments],
    customers: [],
  };
};

// Payload builder for issue thread
const buildIssueThreadPayload = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const customers = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.customers
  );

  const transactionType = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.issueType
  );

  return {
    channelType: 'THT',
    teamMemberIds: teamMember,
    divisionIds: [],
    cfaIds: [],
    status: {
      transactionType,
    },
    customers,
  };
};

const checkIfAnyIssueFilterApplied = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const customers = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.customers
  );
  const transactionType = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.issueType
  );

  if (teamMember?.length || customers?.length || transactionType?.length)
    return true;
  return false;
};

const checkIfAnyCustomerFilterApplied = (appliedFilters: FilterInputs) => {
  const teamMember = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadTeamMembers
  );
  const cfas = getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa);
  const status = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.threadStatus
  );
  const divisions = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );

  if (teamMember?.length || cfas?.length || status?.length || divisions?.length)
    return true;
  return false;
};

export {
  buildCustomerThreadPayload,
  buildIssueThreadPayload,
  checkIfAnyIssueFilterApplied,
  checkIfAnyCustomerFilterApplied,
};
