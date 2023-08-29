import _ from 'lodash';

export const ALL_ROUTES = {
  // HOME
  HOME_PAGE: '/admin/home',
  // REPORTS
  REPORTS_PAGE: '/admin/reports',
  // COMMERCE APP
  SELECT_PRINCIPAL_PAGE: '/admin/principal/select-principal',
  COMMERCE_BASE_ROUTE: '/admin/principal/:principal',
  LEDGERS_LIST: '/ledgers',
  LEDGERS_PAYMENT_DETAILS: 'ledgers/:paymentId',
  PRODUCTS_LIST: '/products',
  SCHEMES_LIST: '/schemes',
  ORDERS_LIST: '/orders',
  ORDER_LIST: '/order',
  ORDERS_VIEW_DETAILS: '/orders/:id',
  TRACK_PO_LIST: '/orders/poFiles',
  TRACK_PO_VIEW_DETAILS: '/orders/poFiles/:id',
  MANUAL_ORDER: '/place-order/manual',
  UPLOAD_ORDER: '/place-order/upload',
  RETURNS_LIST: '/returns',
  MANUAL_RETURN: '/create-return/manual',
  UPLOAD_RETURN: '/create-return/upload',
  RETURNS_VIEW_DETAILS: '/returns/:id',
  CLAIMS_LIST: '/claims',
  // LEDGERS_LIST: '/admin/principal/:principal/ledgers',
  // PRODUCTS_LIST: '/admin/principal/:principal/products',
  // SCHEMES_LIST: '/admin/principal/:principal/schemes',
  // ORDERS_LIST: '/admin/principal/:principal/orders',
  // ORDER_LIST: '/admin/principal/:principal/order',
  // ORDERS_VIEW_DETAILS: '/admin/principal/:principal/orders/:id',
  // TRACK_PO_LIST: '/admin/principal/:principal/orders/poFiles',
  // TRACK_PO_VIEW_DETAILS: '/admin/principal/:principal/orders/poFiles/:id',
  // MANUAL_ORDER: '/admin/principal/:principal/place-order/manual',
  // UPLOAD_ORDER: '/admin/principal/:principal/place-order/upload',
  // RETURNS_LIST: '/admin/principal/:principal/returns',
  // MANUAL_RETURN: '/admin/principal/:principal/create-return/manual',
  // RETURNS_VIEW_DETAILS: '/admin/principal/:principal/returns/:id',
  // CLAIMS_LIST: '/admin/principal/:principal/claims',

  // COMMUNICATION APP
  COMMUNICATION_BASE_ROUTE: '/admin/communication',
  CONVERSATION_SCREEN: '/channels',
  CHANNELS_DETAILS_SCREEN: '/channels/channelDetails',
  THREAD_DETAILS_SCREEN: '/threads/threadDetails',
  THREADS_SCREEN: '/threads',
  CREATE_CHANNEL_SCREEN: '/create-channel',
  CLAIM_DETAILS_SCREEN: '/claim/details',
  ORDER_DETAILS_SCREEN: '/order/details',
  //SETTINGS
  TEAM_INVITES_LIST: '/admin/team/members/list',
  //HIERARCHY
  HIERARCHY_CREATE: '/admin/hierarchy/create',
  HIERARCHY_LIST: '/admin/hierarchy/list',
  HIERARCHY_GROUP: '/admin/hierarchy/group',
  HIERARCHY_GROUP_CREATE: '/admin/hierarchy/creategroups',
  HIERARCHY_SEGMENTATION: '/admin/hierarchy/segmentation',
  SETTINGS: '/admin/settings',
  IMPORTS: '/admin/imports',
  FIRM_DETAILS: '/admin/myAccount/firmDetails',
  CREDENTIALS: '/admin/myAccount/credentials',
  PAYMENTS: '/admin/myAccount/payments',
  NOTIFICATIONS: '/admin/myAccount/notifications',
  // ZONO MONEY
  ZONO_MONEY_BASE_ROUTE: '/admin/payments',
  DAYBOOK_BASE_ROUTE: 'daybook',
  DAYBOOK_DETAILS: 'details',
  COLLECTION: 'collection',
  DUE: 'due',
  DEPOSITED: 'deposited',
  TEAM_COLLECTION: 'teamCollection',
  TEAM_COLLECTION_SUMMARY: 'teamCollectionSummary',
  TEAM_MEMBER_OUTSTANDING_SUMMARY: 'teamMemberOutstandingSummary',
  DUE_BY_CUSTOMER: 'dueByCustomerReport',
  DUE_BY_ROUTE: 'dueByRoute',
  CHEQUE_BOOK: '/cheque-book',
  CUSTOMER_LEDGER_SUMMARY: 'customerLedgerSummary',
  OUTSTANDING_BY_ROUTE: 'outstandingByRoute',
  OUTSTANDING_BY_TEAM_MEMBER: 'outstandingByTeamMember',
  CUSTOMER_BASE_ROUTE: 'customers',
  CUSTOMER_LIST: 'list',
  CUSTOMER_PROFILE: 'profile',
  CUSTOMER_LEDGER: 'ledger',
  CUSTOMER_INVOICE: 'invoice',
  CUSTOMER_TRANSACTION: 'transaction',
  CUSTOMER_ACCOUNT_DETAILS: 'accountDetails',
  INVOICE_BASE_ROUTE: 'invoices',
  ALL_INVOICES: 'all',
  OVERDUE_INVOICES: 'overDue',
  UNPAID_INVOICES: 'unPaid',
  PAID_INVOICES: 'paid',
  INVOICE_DETAILS: 'details',
  TRANSACTIONS: 'transactions',
  RECEIVING_PAYMENTS: 'receivingPayments',
  SETTLEMENTS: 'settlements',
  RECORD_RECEIVING_PAYMENTS: 'recordReceivingPayments',
  RECEIVING_PAYMENT_DETAILS: 'receivingPaymentsDetails',
  RECORD_PAYMENT: 'records',
  PAYMENT_DETAILS: 'details',
  CUSTOMER_HELP: '/admin/invites/helpCustomer',
  ADD_CUSTOMERS: '/admin/invites/addcustomers',
  SELECTION_HIERARCHY: '/admin/invites/selectionhiearachy',
  INVOICE_HELP: '/admin/payments/invoiceHelp',
  EKYC_DETAILS: '/admin/payments/ekyc/ekycDetails',
};

export const CUSTOMER_COMMERCE_APP_ROUTES = {
  LEDGERS_LIST: '/admin/principal/:principal/ledgers',
  PRODUCTS_LIST: '/admin/principal/:principal/products',
  SCHEMES_LIST: '/admin/principal/:principal/schemes',
  ORDERS_LIST: '/admin/principal/:principal/orders',
  ORDER_LIST: '/admin/principal/:principal/order',
  ORDERS_VIEW_DETAILS: '/admin/principal/:principal/orders/:id',
  TRACK_PO_LIST: '/admin/principal/:principal/orders/poFiles',
  TRACK_PO_VIEW_DETAILS: '/admin/principal/:principal/orders/poFiles/:id',
  MANUAL_ORDER: '/admin/principal/:principal/place-order/manual',
  UPLOAD_ORDER: '/admin/principal/:principal/place-order/upload',
  RETURNS_LIST: '/admin/principal/:principal/returns',
  MANUAL_RETURN: '/admin/principal/:principal/create-return/manual',
  RETURNS_VIEW_DETAILS: '/admin/principal/:principal/returns/:id',
  CLAIMS_LIST: '/admin/principal/:principal/claims',
};

export const ALL_ROUTES_VARIABLES = {
  COMMERCE_BASE_ROUTE: (principalName: string) =>
    `/admin/principal/${principalName.split(' ').join('-')}`,
  ORDERS_VIEW_DETAILS: (id: number) => `/orders/${id}`,
  RETURNS_VIEW_DETAILS: (id: number) => `/returns/${id}`,
  TRACK_PO_VIEW_DETAILS: (id: string) => `/orders/poFiles/${id}`,
  LEDGERS_PAYMENT_DETAILS: (paymentId: string) => `/ledgers/${paymentId}`,
  HIERARCHY_GROUP: (id: string) => `/admin/hierarchy/group?id=${id}`,
  HIERARCHY_SEGMENTATION: (name: string) =>
    `/admin/hierarchy/segmentation?name=${name}`,
  HIERARCHY_GROUP_CREATE: (data: {
    itemId: string;
    groupsName: string;
    parentGroupId: string;
  }) =>
    `/admin/hierarchy/creategroups?id=${data.itemId}&name=${data.groupsName}&parentGroupId=${data.parentGroupId}`,
};

// export const ALL_ROUTES_VARIABLES = {
//   COMMERCE_BASE_ROUTE: (principalName: string) =>
//     `/admin/principal/${principalName.split(' ').join('-')}`,
//   ORDERS_VIEW_DETAILS: (principalName: string, id: number) =>
//     `/admin/principal/${principalName.split(' ').join('-')}/orders/${id}`,
//   RETURNS_VIEW_DETAILS: (id: number) => `/returns/${id}`,
//   TRACK_PO_VIEW_DETAILS: (id: string) => `/orders/poFiles/${id}`,
//   HIERARCHY_GROUP: (id: string) => `/admin/hierarchy/group?id=${id}`,
//   HIERARCHY_SEGMENTATION: (name: string) =>
//     `/admin/hierarchy/segmentation?name=${name}`,
//   HIERARCHY_GROUP_CREATE: (data: {
//     itemId: string;
//     groupsName: string;
//     parentGroupId: string;
//   }) =>
//     `/admin/hierarchy/creategroups?id=${data.itemId}&name=${data.groupsName}&parentGroupId=${data.parentGroupId}`,
// };

export const getZonoMoneyRoute = (r1: string, r2?: string) => {
  let path = ALL_ROUTES.ZONO_MONEY_BASE_ROUTE;
  if (!_.isEmpty(r1)) {
    path = `${path}/${r1}`;
    if (r2) {
      path = `${path}/${r2}`;
    }
    return path;
  }
  return '';
};
