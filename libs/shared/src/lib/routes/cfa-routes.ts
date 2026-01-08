export const CFA_COMMERCE_APP_ROUTES = {
  // COMMERCE APP
  LEDGERS_LIST: '/admin/ledgers/customers/:id',
  LEDGERS_CUSTOMERS_LIST: '/admin/ledgers/customers',
  LEDGERS_PAYMENT_DETAILS:
    '/admin/ledgers/customers/:id/paymentDetails/:paymentId',
  PRODUCTS_LIST: '/admin/catalog/products',

  SCHEMES_LIST: '/admin/catalog/schemes',
  CREATE_SCHEME_VIEW: '/admin/catalog/schemes/create',
  TURNOVER_SCHEMES_LIST: '/admin/turnover-schemes',
  TURNOVER_SCHEMES_DETAILS: '/admin/turnover-schemes/details/:id',
  TURNOVER_CUSTOMERS_DETAILS: '/admin/turnover-schemes/customer/details/:id',
  TURNOVER_SCHEMES_INVOICES: '/admin/turnover-schemes/invoices',
  TURNOVER_SCHEMES_INVOICE_DETAILS:
    '/admin/turnover-schemes/invoices/details/:id',
  TURNOVER_SCHEMES_CUSTOMERS: '/admin/turnover-schemes/customers',
  CREATE_TURNOVER_SCHEME: '/admin/turnover-schemes/create',
  ORDERS_LIST: '/admin/orders',
  RETURNS_LIST: '/admin/returns',
  REPORTS_LIST: '/admin/reports',
  MANUAL_RETURN: '/admin/create-return/manual',
  UPLOAD_RETURN: '/admin/returns/create-return/upload',
  ORDERS_VIEW_DETAILS: '/admin/orders/:id',
  TRACK_PO_VIEW_DETAILS: '/admin/orders/poFiles/:id',
  MANUAL_ORDER_SELECT_CUSTOMER: '/admin/orders/place-order/manual',
  MANUAL_RETURN_SELECT_CUSTOMER: '/admin/returns/create-return/manual',
  CUSTOMERS_MANUAL_ORDER: '/admin/place-order/customers/manual',
  CUSTOMERS_UPLOAD_ORDER: '/admin/place-order/customers/upload',
  UPLOAD_ORDER: '/admin/orders/place-order/upload',
  UPLOAD_ORDER_SELECT_CUSTOMER: '/admin/orders/place-order/select-customer',
  UPLOAD_RETURN_SELECT_CUSTOMER: '/admin/returns/create-return/select-customer',
  CUSTOMERS_LIST: '/admin/customers',
  SEGMENTS_LIST: '/admin/segments',
  SEGMENT_CREATE: '/admin/segment/create',
  SEGMENT_VIEW_DETAILS: '/admin/segments/:id',
  SEGMENT_EDIT: '/admin/segment/:id',
  SYNC_CUSTOMERS: '/admin/customers/sync',
  // DIVISIONS_LIST: '/admin/divisions',
  PRICE_LIST: '/admin/priceList',
  CAMPAIGN_LIST: '/admin/campaigns',
  CAMPAIGN_DETAILS: '/admin/campaign/details/:id',
  PRICE_LIST_UPLOAD: '/admin/priceList/upload',
  EDIT_PRICE_LIST: '/admin/priceList/edit',
  RETURNS_VIEW_DETAILS: '/admin/returns/:id',
  INVOICES_LIST: '/admin/invoices',
  INVOICE_VIEW_DETAILS: '/admin/invoices/details',

  PAYMENTS_LIST: '/admin/payments',
  // CFA_LIST:'/admin/cfa','
  PAYMENTS_VIEW_DETAILS: '/admin/payments/details/:id',
  CUSTOMER_BULK_FILE_UPLOAD: '/admin/customer/bulk/upload',
  PRODUCTS_BULK_FILE_UPLOAD: '/admin/product/bulk/upload',
  // DIVISIONS_BULK_FILE_UPLOAD: '/admin/divisions/bulk/upload',
  HEAD_DIVISIONS_BULK_FILE_UPLOAD: '/admin/head/divisions/bulk/upload',
  SCHEMES_BULK_FILE_UPLOAD: '/admin/schemes/bulk/upload',
  // CFA_BULK_FILE_UPLOAD: '/admin/cfa/bulk/upload',

  LEDGER_BULK_FILE_UPLOAD: '/admin/ledger/bulk/upload',

  GROUP_SEGMENTS: '/admin/groups/segments',
  FIELD_OPS_ROUTES: '/admin/field-ops/routes',
  FIELD_OPS_DASHBOARD: '/admin/field-ops/dashboard',
  FIELD_OPS_BEAT_PLAN: '/admin/field-ops/beat-plan/schedules',
  FIELD_OPS_PLANS: '/admin/field-ops/plans',
  FIELD_OPS_BEAT_PLAN_ROUTE: '/admin/field-ops/beat-plan/create/route',
  FIELD_OPS_BEAT_PLAN_CUSTOMER: '/admin/field-ops/beat-plan/create/customer',
  FIELD_OPS_BEAT_PLAN_EDIT: '/admin/field-ops/beat-plan/edit/:id',
  FIELD_OPS_SALES_TEAM: '/admin/field-ops/sales-team',
};

export const CFA_COMMERCE_APP_ROUTES_SETTINGS = {
  //SETTINGS
  CFA_SETTINGS: { path: '/admin/cfa', permissions: ['cfa_read'] },
  DIVISION_SETTINGS: '/admin/divisions',
  CUSTOMER_SETTINGS: '/admin/customer-config',
  WORKSPACE_SETTINGS: '/admins/workspace-config',
  DIVISION_CONFIGURATION_SETTINGS: '/admin/division-config',
  CUSTOMER_GROUP_SETTINGS: '/admins/customer-group-config',
};

export const CFA_COMMERCE_ROUTES_VARIABLES = {
  ORDERS_VIEW_DETAILS: (id: any) => `/admin/orders/${id}`,
  RETURNS_VIEW_DETAILS: (id: number) => `/admin/returns/${id}`,
  SEGMENT_VIEW_DETAILS: (id: string) => `/admin/segments/${id}`,
  SEGMENT_EDIT: (id: string) => `/admin/segment/${id}`,
  CREATE_SCHEME_VIEW: (id: number) => `/admin/catalog/schemes/create?id=${id}`,
  SCHEME_VIEW_DETAILS: (id: number) =>
    `/admin/catalog/schemes/create?schemeId=${id}`,
  INVOICE_VIEW_DETAILS: (id: string, inviteId: string) =>
    `/admin/invoices/details?id=${id}&inviteId=${inviteId}`,
  TRACK_PO_VIEW_DETAILS: (id: string) => `/admin/orders/poFiles/${id}`,
  PAYMENT_VIEW_DETAILS: (id: string) => `/admin/payments/details/${id}`,
  FIELD_OPS_BEAT_PLAN_EDIT: (id: any) =>
    `/admin/field-ops/beat-plan/edit/${id}`,
  TURNOVER_SCHEMES_DETAILS: (id: any) =>
    `/admin/turnover-schemes/details/${id}`,
  TURNOVER_CUSTOMERS_DETAILS: (id: any) =>
    `/admin/turnover-schemes/customer/details/${id}`,
  TURNOVER_SCHEMES_INVOICE_DETAILS: (id: any) =>
    `/admin/turnover-schemes/invoices/details/${id}`,
};
