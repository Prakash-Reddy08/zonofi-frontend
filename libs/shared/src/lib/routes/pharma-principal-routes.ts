export const PHARMA_PRINCIPAL_ROUTES = {
  // HOME
  //   HOME_PAGE: '/admin/home',
  //   // REPORTS
  //   REPORTS_PAGE: '/admin/reports',
  //   LEDGERS_LIST: '/catalog/ledgers',
  //   INVOICES_LIST: 'admin/invoices',
};

export const PHARMA_PRINCIPAL_COMMERCE_APP_ROUTES = {
  // COMMERCE APP
  CUSTOMERS_LIST: '/admin/sales/customers',
  LEDGERS_LIST: '/admin/sales/ledgers',
  PRODUCTS_LIST: '/admin/sales/products',
  SCHEMES_LIST: '/admin/sales/schemes',
  ORDERS_LIST: '/admin/sales/orders',
  ORDERS_VIEW_DETAILS: '/admin/sales/orders/:id',
  RETURNS_LIST:'/admin/sales/returns',
  RETURNS_VIEW_DETAILS:'/admin/sales/returns/:id',
  //   TRACK_PO_VIEW_DETAILS: '/admin/orders/poFiles/:id',
  //   MANUAL_ORDER: '/admin/orders/place-order/manual',
  //   CUSTOMERS_MANUAL_ORDER: '/admin/place-order/customers/manual',
  //   CUSTOMERS_UPLOAD_ORDER: '/admin/place-order/customers/upload',
  //   UPLOAD_ORDER: '/admin/orders/place-order/upload',
  //   UPLOAD_ORDER_SELECT_CUSTOMER: '/admin/orders/place-order/select-customer',
  //   CUSTOMERS_LIST: '/admin/customers',
  //   INVOICES_LIST: '/admin/invoices',
  //   DIVISIONS_LIST: '/admin/divisions',
};

export const PHARMA_PRINCIPAL_COMMERCE_ROUTES_VARIABLES = {
  ORDERS_VIEW_DETAILS: (id: any) => `/admin/sales/orders/${id}`,
};
