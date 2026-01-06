export const PRINCIPAL_ROUTES = {};

export const PRINCIPAL_COMMERCE_APP_ROUTES = {
  // COMMERCE APP
  CUSTOMERS_LIST: '/admin/sales/customers',
  LEDGERS_LIST: '/admin/sales/ledgers/customers/:id',
  LEDGERS_CUSTOMER_LIST: '/admin/sales/lnfigedgers/customers',
  LEDGERS_PAYMENT_DETAILS:
    '/admin/sales/ledgers/customers/:id/paymentDetails/:paymentId',
  PRODUCTS_LIST: '/admin/sales/products',
  SCHEMES_LIST: '/admin/sales/schemes',
  TURNOVER_SCHEMES_LIST: '/admin/turnover-schemes',
  TURNOVER_SCHEMES_DETAILS: '/admin/turnover-schemes/details/:id',
  TURNOVER_CUSTOMERS_DETAILS: '/admin/turnover-schemes/customer/details/:id',
  TURNOVER_SCHEMES_INVOICES: '/admin/turnover-schemes/invoices',
  TURNOVER_SCHEMES_INVOICE_DETAILS:
    '/admin/turnover-schemes/invoices/details/:id',
  TURNOVER_SCHEMES_CUSTOMERS: '/admin/turnover-schemes/customers',
  CREATE_TURNOVER_SCHEME: '/admin/turnover-schemes/create',
  ORDERS_LIST: '/admin/sales/orders',
  REPORTS_LIST: '/admin/reports',
  CFA_REPORTS: '/admin/cfa-reports',
  ORDER_LINE_REPORTS: '/admin/order-line-report',
  ORDER_REPORTS: '/admin/order-reports',
  SALES_LEADERBOARD_REPORTS: '/admin/sales-leaderboard-reports',
  SALES_LEADERBOARD_CLOCKIN_REPORT: '/admin/salesteam-clock-reports',
  // SALES_TEAM_ACTIVITY_MEMBER_DETAILS:
  //   '/admin/sales-team-activity/member-details',
  CUSTOMER_PERFORMACE_REPORTS: '/admin/customer-performance-reports',
  PRODUCT_PERFORMACE_REPORTS: '/admin/product-performance-reports',
  INVOICE_REPORTS: '/admin/invoice-reports',
  SALES_TEAM_CHECKIN_REPORTS: '/admin/sales-team-checkin-reports',
  DYNAMIC_SEGMENTS_REPORTS: '/admin/dynamic-segments-reports',
  DYNAMIC_SEGMENTS_REPORTS_DETAILS: '/admin/dynamic-segment-reports-details',
  PAYMENT_SCREEN: '/admin/payments',
  CFA_LIST: '/admin/cfa',
  DIVISIONS_LIST: '/admin/divisions',
  CFA_BULK_FILE_UPLOAD: '/admin/cfa/bulk/upload',
  DIVISIONS_BULK_FILE_UPLOAD: '/admin/divisions/bulk/upload',

  PAYMENT_REPORTS: '/admin/payment-reports',
  // INVOICES_LIST: '/admin/sales/invoices',
  TRACK_PO_LIST: '/admin/sales/track-po',

  ORDERS_VIEW_DETAILS: '/admin/sales/orders/:id',
  RETURNS_LIST: '/admin/sales/returns',
  RETURNS_VIEW_DETAILS: '/admin/sales/returns/:id',

  CFA_SETTINGS: '/admin/sales/setting/cfa',
  DIVISION_SETTINGS: '/admin/sales/settings/divisions',
  CUSTOMER_SETTINGS: '/admin/customer-config',
  WORKSPACE_SETTINGS: '/admin/workspace-config',
  DIVISION_CONFIGURATION_SETTINGS: '/admin/division-config',
  CUSTOMER_GROUP_SETTINGS: '/admin/customer-group-config',
  PRODUCTS_UPLOAD_HISTORY: '/admin/products/history',
  CUSTOMERS_UPLOAD_HISTORY: '/admin/customers/history',

  FIELD_OPS_DASHBOARD: '/admin/field-ops/dashboard',
  FIELD_OPS_BEAT_PLAN: '/admin/field-ops/beat-plan/schedules',
  FIELD_OPS_PLANS: '/admin/field-ops/plans',
  FIELD_OPS_BEAT_PLAN_ROUTE: '/admin/field-ops/beat-plan/create/route',
  FIELD_OPS_BEAT_PLAN_CUSTOMER: '/admin/field-ops/beat-plan/create/customer',
  FIELD_OPS_BEAT_PLAN_EDIT: '/admin/field-ops/beat-plan/edit/:id',
  FIELD_OPS_SALES_TEAM: '/admin/field-ops/sales-team',
  //   CUSTOMERS_UPLOAD: '/admin/customers/upload',
};

export const PRINCIPAL_COMMERCE_ROUTES_VARIABLES = {
  ORDERS_VIEW_DETAILS: (id: any) => `/admin/sales/orders/${id}`,
  TRACK_PO_VIEW_DETAILS: (id: any) => `/admin/sales/track-po/${id}`,
  RETURNS_VIEW_DETAILS: (id: any) => `/admin/sales/returns/${id}`,
  FIELD_OPS_BEAT_PLAN_EDIT: (id: any) =>
    `/admin/field-ops/beat-plan/edit/${id}`,
  LEDGERS_PAYMENT_DETAILS: (paymentId: any) =>
    `/admin/sales/ledgers/${paymentId}`,
  TURNOVER_SCHEMES_DETAILS: (id: any) =>
    `/admin/turnover-schemes/details/${id}`,
  TURNOVER_CUSTOMERS_DETAILS: (id: any) =>
    `/admin/turnover-schemes/customer/details/${id}`,
  TURNOVER_SCHEMES_INVOICE_DETAILS: (id: any) =>
    `/admin/turnover-schemes/invoices/details/${id}`,
};
