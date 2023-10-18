import _ from 'lodash';

export const SUPPORT_USER_ROUTES: any = {
  CUSTOMERS_LIST: '/support/customers',
};

export const SUPER_ADMIN_ROUTES: any = {
  ROLES_LIST: '/admin/roles',
};

export const USERS_LIST: any = {
  USERS: '/support/users'
}; 



export type allRoutesType = {
  [key: string]: { path: string; permissions: Array<permissions> };
};

export type permissions =
  | 'collection_report_write'
  | 'role_assignment_write'
  | 'outstanding_report_read'
  | 'outstanding_report_write'
  | 'events_write'
  | 'scheduler_task_read'
  | 'document_read'
  | 'scheduler_task_write'
  | 'promotion_read'
  | 'invoice_write'
  | 'order_read'
  | 'team_member_assignment_read'
  | 'settlements_write'
  | 'promotion_write'
  | 'order_write'
  | 'customer_groups_read'
  | 'einvoice_read'
  | 'division_read'
  | 'customer_groups_write'
  | 'tax_read'
  | 'division_write'
  | 'einvoice_write'
  | 'customer_hierarchy_read'
  | 'product_read'
  | 'cfa_read'
  | 'role_assignment_read'
  | 'customer_hierarchy_write'
  | 'cfa_write'
  | 'channel_read'
  | 'hierarchy_dimensions_read'
  | 'product_write'
  | 'collection_write'
  | 'settings_read'
  | 'country_read'
  | 'hierarchy_dimensions_write'
  | 'customer_assignment_read'
  | 'party_account_book_read'
  | 'workspace_read'
  | 'settings_write'
  | 'party_account_book_write'
  | 'events_read'
  | 'payment_read'
  | 'team_member_read'
  | 'workspace_write'
  | 'payments_write'
  | 'subscriptions_read'
  | 'recevied_payments_read'
  | 'subscriptions_write'
  | 'reminders_read'
  | 'po_read'
  | 'team_member_assignment_write'
  | 'po_write'
  | '';

export const ALL_ROUTES: any = {
  HOME_PAGE: { path: '/admin/home', permissions: [] },
  SUPPORT_HOME_PAGE: { path: '/support/home', permissions: [] },
  SUPPORT_CUSTOMERS_LIST: { path: '/support/customers', permissions: [] },
  SUPPORT_REPORTS_LIST: { path: '/support/reports', permissions: [] },

  LOGIN: { path: '/login' }, // Onboarding Route
  OTP: { path: '/otp' }, // Onboarding Route
  REPORTS_PAGE: { path: '/admin/reports', permissions: [] },
  SELECT_PRINCIPAL_PAGE: {
    path: '/admin/principal/select-principal',
    permissions: [],
  },
  COMMERCE_BASE_ROUTE: { path: '/admin/principal/:principal', permissions: [] },

  /// Commerce END
  COMMUNICATION_BASE_ROUTE: { path: '/admin/communication', permissions: [] },
  CONVERSATION_SCREEN: { path: '/channels', permissions: [] },
  CHANNELS_DETAILS_SCREEN: {
    path: '/channels/channelDetails',
    permissions: [],
  },
  THREAD_DETAILS_SCREEN: { path: '/threads/threadDetails', permissions: [] },
  THREADS_SCREEN: { path: '/threads', permissions: [] },
  CREATE_CHANNEL_SCREEN: { path: '/create-channel', permissions: [] },
  TEAM_INVITES_LIST: { path: '/admin/team/members/list', permissions: [] },
  HIERARCHY_CREATE: { path: '/admin/hierarchy/create', permissions: [] },
  HIERARCHY_LIST: { path: '/admin/hierarchy/list', permissions: [] },
  HIERARCHY_GROUP: { path: '/admin/hierarchy/group', permissions: [] },
  HIERARCHY_GROUP_CREATE: {
    path: '/admin/hierarchy/creategroups',
    permissions: [],
  },
  HIERARCHY_SEGMENTATION: {
    path: '/admin/hierarchy/segmentation',
    permissions: [],
  },
  SETTINGS: { path: '/admin/settings', permissions: [] },
  IMPORTS: { path: '/admin/imports', permissions: [] },
  FIRM_DETAILS: { path: '/admin/myAccount/firmDetails', permissions: [] },
  CREDENTIALS: { path: '/admin/myAccount/credentials', permissions: [] },
  CONFIGURATIONS: { path: '/admin/configurations', permissions: [] },
  PAYMENTS: { path: '/admin/myAccount/payments', permissions: [] },
  NOTIFICATIONS: { path: '/admin/myAccount/notifications', permissions: [] },
  
  ZONO_MONEY_BASE_ROUTE: { path: '/admin/payments', permissions: [] },
  CUSTOMER_SETTINGS: {path: '/admin/customer-config',permissions : []},
  WORKSPACE_SETTINGS: {path: '/admin/workspace-config', permissions : []},
  DIVISION_CONFIGURATION_SETTINGS: {path: '/admin/division-config',  permissions : []},
  CUSTOMER_GROUP_SETTINGS: {path: '/admin/customer-group-config', permissions : []},

  CFA_SETTINGS: {path: '/admin/cfa', permissions: []},
  
  DAYBOOK_BASE_ROUTE: { path: 'daybook', permissions: [] },
  DAYBOOK_DETAILS: { path: 'details', permissions: [] },
  COLLECTION: { path: 'collection', permissions: [] },
  DUE: { path: 'due', permissions: [] },
  DEPOSITED: { path: 'deposited', permissions: [] },
  TEAM_COLLECTION: { path: 'teamCollection', permissions: [] },
  TEAM_COLLECTION_SUMMARY: { path: 'teamCollectionSummary', permissions: [] },
  TEAM_MEMBER_OUTSTANDING_SUMMARY: {
    path: 'teamMemberOutstandingSummary',
    permissions: [],
  },
  DUE_BY_CUSTOMER: { path: 'dueByCustomerReport', permissions: [] },
  DUE_BY_ROUTE: { path: 'dueByRoute', permissions: [] },
  CHEQUE_BOOK: { path: '/cheque-book', permissions: [] },
  CUSTOMER_LEDGER_SUMMARY: { path: 'customerLedgerSummary', permissions: [] },
  OUTSTANDING_BY_ROUTE: { path: 'outstandingByRoute', permissions: [] },
  OUTSTANDING_BY_TEAM_MEMBER: {
    path: 'outstandingByTeamMember',
    permissions: [],
  },
  CUSTOMER_BASE_ROUTE: { path: 'customers', permissions: [] },
  CUSTOMER_LIST: { path: 'list', permissions: [] },
  CUSTOMER_PROFILE: { path: 'profile', permissions: [] },
  CUSTOMER_LEDGER: { path: 'ledger', permissions: [] },
  CUSTOMER_INVOICE: { path: 'invoice', permissions: [] },
  CUSTOMER_TRANSACTION: { path: 'transaction', permissions: [] },
  CUSTOMER_ACCOUNT_DETAILS: { path: 'accountDetails', permissions: [] },
  INVOICE_BASE_ROUTE: { path: 'invoices', permissions: [] },
  ALL_INVOICES: { path: 'all', permissions: [] },
  OVERDUE_INVOICES: { path: 'overDue', permissions: [] },
  UNPAID_INVOICES: { path: 'unPaid', permissions: [] },
  PAID_INVOICES: { path: 'paid', permissions: [] },
  INVOICE_DETAILS: { path: 'details', permissions: [] },
  TRANSACTIONS: { path: 'transactions', permissions: [] },
  RECEIVING_PAYMENTS: { path: 'receivingPayments', permissions: [] },
  SETTLEMENTS: { path: 'settlements', permissions: [] },
  RECORD_RECEIVING_PAYMENTS: {
    path: 'recordReceivingPayments',
    permissions: [],
  },
  RECEIVING_PAYMENT_DETAILS: {
    path: 'receivingPaymentsDetails',
    permissions: [],
  },
  RECORD_PAYMENT: { path: 'records', permissions: [] },
  PAYMENT_DETAILS: { path: 'details', permissions: [] },
  CUSTOMER_HELP: { path: '/admin/invites/helpCustomer', permissions: [] },
  ADD_CUSTOMERS: { path: '/admin/invites/addcustomers', permissions: [] },
  SELECTION_HIERARCHY: {
    path: '/admin/invites/selectionhiearachy',
    permissions: [],
  },
  INVOICE_HELP: { path: '/admin/payments/invoiceHelp', permissions: [] },
  EKYC_DETAILS: { path: '/admin/payments/ekyc/ekycDetails', permissions: [] },
  ORDER_LIST: {
    path: '/admin/principal/:principal/order',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/order`,
    permissions: ['order_read'],
  },
  
  CLAIM_DETAILS_SCREEN: { path: '/claim/details', permissions: [] },
  ORDER_DETAILS_SCREEN: { path: '/order/details', permissions: [] },


  CLAIMS_LIST: {
    path: '/admin/principal/:principal/claims',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/claims`,
    permissions: ['claim_read'],
  },
  INVOICES_LIST: { path: '/admin/sales/invoices', permissions: ['order_read'] },
  INVOICE_LIST: {path: '/admin/sales/invoice', permissions: ['order_read']},
  INVOICE_LIST_COMMERCE: { path: '/admin/principal/:principal/invoice/',
  method: (principalName: string) =>
    `/admin/principal/${principalName.split(' ').join('-')}/invoice`,
  permissions: ['order_read'],},
  INVOICES_LIST_COMMERCE: {
    path: '/admin/principal/:principal/invoices/',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/invoices`,
    permissions: ['order_read'],
  },
  INVOICES_LIST_CFA: '/admin/invoices',
};

export const CUSTOMER_COMMERCE_APP_ROUTES = {
  LEDGERS_PAYMENT_DETAILS: {
    path: '/admin/principal/:principal/ledgers/paymentDetails/:paymentId',
    method: (id: any, principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/ledgers/paymentDetails/${id}`,
    permissions: ['ledger_write'],
  },

  LEDGERS_LIST: {
    path: '/admin/principal/:principal/ledgers',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/ledgers`,
    permissions: ['ledger_read'],
  },
  PRODUCTS_LIST: {
    path: '/admin/principal/:principal/products',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/products`,
    permissions: ['product_read'],
  },
  SCHEMES_LIST: {
    path: '/admin/principal/:principal/schemes',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/schemes`,
    permissions: ['promotion_read'],
  },
  ORDERS_LIST: {
    path: '/admin/principal/:principal/orders',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/orders`,
    permissions: ['order_read'],
  },

  ORDERS_VIEW_DETAILS: {
    path: '/admin/principal/:principal/orders/:id',
    method: (id: number, principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/orders/${id}`,
    permissions: ['order_read'],
  },
  TRACK_PO_LIST: {
    path: '/admin/principal/:principal/orders/trak-po',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/track-po`,
    permissions: ['po_read'],
  },
  TRACK_PO_VIEW_DETAILS: {
    path: '/admin/principal/:principal/orders/track-po/:id',
    method: (id: string, principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/orders/track-po/${id}`,
    permissions: ['po_read'],
  },
  MANUAL_ORDER: {
    path: '/admin/principal/:principal/place-order/manual',
    method: (principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/place-order/manual`,
    permissions: ['order_write'],
  },
  UPLOAD_ORDER: {
    path: '/admin/principal/:principal/place-order/upload',
    method: (principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/place-order/upload`,
    permissions: ['order_write'],
  },
  RETURNS_LIST: {
    path: '/admin/principal/:principal/returns',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/returns`,
    permissions: ['claim_read'],
  },
  MANUAL_RETURN: {
    path: '/admin/principal/:principal/create-return/manual',
    method: (principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/create-return/manual`,
    permissions: ['claim_write'],
  },
  RETURNS_VIEW_DETAILS: {
    path: '/admin/principal/:principal/returns/:id',
    method: (id: number, principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/returns/${id}`,
    permissions: ['claim_read'],
  },
  UPLOAD_RETURN: {
    path: '/admin/principal/:principal/create-return/upload',
    method: (principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/create-return/upload`,
    permissions: ['claim_write'],
  },
  INVOICES_LIST: {
    path: '/admin/principal/:principal/invoices',
    method: (principalName: string) =>
      `/admin/principal/${principalName.split(' ').join('-')}/invoices`,
    permissions: ['invoice_read'],
  },
  INVOICES_VIEW_DETAILS: {
    path: '/admin/principal/:principal/invoices/details',
    method: (id: string, inviteId: string, principalName: string) =>
      `/admin/principal/${principalName
        .split(' ')
        .join('-')}/invoices/details?id=${id}&inviteId=${inviteId}`,
    permissions: ['invoice_read'],
  },
  // FOR CFA ONLY ROUTES --> PERMISSIONS CASE
};

export const PERMISSIONS_LIST = {
  CUSTOMERS_LIST: {
    permissions: ['customer_read'],
  },
  DIVISIONS_LIST: {
    permissions: ['division_read'],
  },
  CFA_LIST: {
    permissions: ['cfa_read'],
  },
  INVOICES_LIST: {
    permissions: ['invoice_read'],
  },
  REPORTS_LIST: {
    permissions: [],
  },
  CHANNELS: {
    permissions: ['channel_read'],
  },

  // PRINCIPAL SETTINGS CASES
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

export const getZonoMoneyRoute = (r1: string, r2?: string) => {
  let path = ALL_ROUTES['ZONO_MONEY_BASE_ROUTE'].path;
  if (!_.isEmpty(r1)) {
    path = `${path}/${r1}`;
    if (r2) {
      path = `${path}/${r2}`;
    }
    return path;
  }
  return '';
};
