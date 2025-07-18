export const SELLER_WEBAPP_ROUTES = {
  SURVEY_FORM: '/form',
  ERROR_SCREEN: '/error-screen',
  CUSTOMERS_LIST: '/active-customers',
  CUSTOMER_DETAILS: '/active-customer/details',
  ORDERS_LIST: '/orders',
  ACCEPT_ORDERS_LIST: '/orders/submitted',
  DRAFT_ORDERS_LIST: '/orders/draft',
  FULFILLED_ORDERS_LIST: '/orders/accepted',
  ORDER_DETAILS: '/order/details',
  READY_TO_DISPATCH: '/order/dispatch',
  CREATE_INVOICE_SUCCESS: '/success',
  ADD_PRODUCT: '/product/add',
  PRODUCT_AVAILABILITY: '/product/availability',
  SHARE_PRODUCTS: '/product/share',
  PRICING: '/pricing',
  CUSTOMER_PRICING: '/pricing/customer-pricing',
  CFA_PRICING: '/pricing/cfa-pricing',
};

export const SELLER_WEBAPP_SHARE_ROUTES = {
  SHARE_AVAILABILTY: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/share-availability}`,
  VIEW_SELECTED_PRODUCTS: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/view-selected}`,
  SELECT_SHARE_TEMPLATE: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/share-template}`,
};
