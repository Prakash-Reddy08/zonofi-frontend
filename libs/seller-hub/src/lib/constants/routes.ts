export const SELLER_WEBAPP_ROUTES = {
  LOGIN: '/login',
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
  CUSTOMER_PRICING: '/pricing/customer',
  CFA_PRICING: '/pricing/cfa',
  CUSTOMER_PRICING_PRODUCTS: '/pricing/customer/products',
  CFA_PRICING_PRODUCTS: '/pricing/cfa/products',
  INVOICES_LIST: '/invoices',
  INVOICE_DETAILS: '/invoices/:invoiceId',
  SELECT_INVOICES: '/invoices/select',
  VIEW_SELECTED_INVOICES: '/invoices/selected',
  PAYMENT: '/payment',
  ACCEPT_PAYMENTS: '/payments/accept',
  PAYMENT_DETAILS: '/payment/details',
  EDIT_PAYMENT: '/payment/edit',
  COLLECT_PAYMENT: '/payment/collect',
  CONVERSATION_LIST: '/conversations',
  CONVERSATION_MESSAGES: '/conversations/:conversationId',
  LOADING_SCREEN: '/loading',
  SEND_INVOICES: '/invoices/send',
  SEND_PAYMENT_REQUEST: '/invoices/payment-request',
  CHOOSE_PLAN: '/choose-plan',
};

export const SELLER_HUB_LOGIN_ROUTES = {
  LOGIN: '/login',
  VERIFY_OTP: '/verifyOtp',
};

export const SELLER_WEBAPP_SHARE_ROUTES = {
  SHARE_AVAILABILTY: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/catalog`,
  VIEW_SELECTED_PRODUCTS: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/view-selected`,
  SELECT_SHARE_TEMPLATE: `${SELLER_WEBAPP_ROUTES.SHARE_PRODUCTS}/share-template`,
};

export const FIELD_OPS_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  ERROR_SCREEN: '/error-screen',
  CUSTOMER_LIST: '/customers',
  UPLOAD: '/upload',
  DAYBOOK: '/daybook',
};
