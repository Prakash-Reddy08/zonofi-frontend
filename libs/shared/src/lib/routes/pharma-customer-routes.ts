export const PHARMA_CUSTOMER_ROUTES = {
  HOME_PAGE: '/admin/home',
  REPORTS_PAGE: '/admin/reports',
  SELECT_PRINCIPAL_PAGE: '/admin/select-principal',
  LEDGERS_LIST: '/admin/:princial/ledgers',
  COMMUNICATION_CHANNELS: '/admin/communication/channels',
};

export const PHARMA_CUSTOMER_ROUTES_VARIABLES = {
  LEDGERS_LIST: (principalName: string) => `/admin/${principalName}/ledgers`,
};
