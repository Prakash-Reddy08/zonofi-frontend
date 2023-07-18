export const PHARMA_CUSTOMER_ROUTES = {
  HOME_PAGE: '/admin/home',
  REPORTS_PAGE: '/admin/reports',
  SELECT_PRINCIPAL_PAGE: '/admin/select-principal',
  COMMERCE_BASE_ROUTE: '/admin/:principal',
  LEDGERS_LIST: '/ledgers',
  COMMUNICATION_CHANNELS: '/admin/communication/channels',
  PRODUCTS_LIST: '/products',
  SCHEMES_LIST: '/schemes',
  ORDERS_LIST: '/orders',
  ORDERS_VIEW_DETAILS: '/orders/:id',
  TRACK_PO_LIST: '/orders/poFiles',
  TRACK_PO_VIEW_DETAILS: '/orders/poFiles/:id',
  MANUAL_ORDER: '/place-order/manual',
  UPLOAD_ORDER: '/place-order/upload',
};

export const PHARMA_CUSTOMER_ROUTES_VARIABLES = {
  COMMERCE_BASE_ROUTE: (principalName: string) => `/admin/${principalName}`,
  ORDERS_VIEW_DETAILS: (id: number) => `/orders/${id}`,
  TRACK_PO_VIEW_DETAILS: (id: string) => `/orders/poFiles/${id}`,
};
