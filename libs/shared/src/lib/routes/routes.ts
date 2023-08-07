export const ALL_ROUTES = {
  // HOME
  HOME_PAGE: '/admin/home',
  // REPORTS
  REPORTS_PAGE: '/admin/reports',
  // COMMERCE APP
  SELECT_PRINCIPAL_PAGE: '/admin/principal/select-principal',
  COMMERCE_BASE_ROUTE: '/admin/principal/:principal',
  LEDGERS_LIST: '/ledgers',
  PRODUCTS_LIST: '/products',
  SCHEMES_LIST: '/schemes',
  ORDERS_LIST: '/orders',
  ORDERS_VIEW_DETAILS: '/orders/:id',
  TRACK_PO_LIST: '/orders/poFiles',
  TRACK_PO_VIEW_DETAILS: '/orders/poFiles/:id',
  MANUAL_ORDER: '/place-order/manual',
  UPLOAD_ORDER: '/place-order/upload',
  RETURNS_LIST: '/returns',
  MANUAL_RETURN: '/create-return/manual',
  RETURNS_VIEW_DETAILS: '/returns/:id',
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
  TEAM_INVITES_LIST: '/admin/teaminvites/sentTeamInvitesList',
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
  DUE_BY_CUSTOMER_REPORT: 'dueByCustomerReport',
  TEAM_COLLECTION: 'teamCollection',
  DUE_BY_ROUTE: 'dueByRoute',
  CHEQUE_BOOK: '/cheque-book',
};

export const ALL_ROUTES_VARIABLES = {
  COMMERCE_BASE_ROUTE: (principalName: string) =>
    `/admin/principal/${principalName.split(' ').join('-')}`,
  ORDERS_VIEW_DETAILS: (id: number) => `/orders/${id}`,
  RETURNS_VIEW_DETAILS: (id: number) => `/returns/${id}`,
  TRACK_PO_VIEW_DETAILS: (id: string) => `/orders/poFiles/${id}`,
  HIERARCHY_GROUP: (id: any) => `/admin/hierarchy/group?id=${id}`,
  HIERARCHY_SEGMENTATION: (name: any) =>
    `/admin/hierarchy/segmentation?name=${name}`,
  HIERARCHY_GROUP_CREATE: (data: {
    itemId: any;
    groupsName: any;
    parentGroupId: any;
  }) =>
    `/admin/hierarchy/creategroups?id=${data.itemId}&name=${data.groupsName}&parentGroupId=${data.parentGroupId}`,
};
