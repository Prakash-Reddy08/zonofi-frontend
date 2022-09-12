import {
  HelpLayout,
  AddChannelLayout,
  ImportLayout,
  OrdersAppWebView,
  ClaimsAppWebView,
  BatchLogsLayout,
  ChequeBookPartyListLayout,
  ChequeBookPartyLedgerDetails,
  LoginOnBehalfLayout,
  ThreadsLayout,
  HomeLayout,
  ReportsLayout,
  SettingsLayout,
  EInvoiceLayout,
  PartyLedgerDetails,
  LedgerPartyListLayout,
  GSTNReportsLayout,
  ChatsLayout
} from '../../screens';
import { CustomerHierarchyNavigator } from './CustomerHierarchyNavigator';
import PaymentsNavigator from './PaymentsNavigator';
import {
  InvitesScreenNavigator,
  TeamInvitesScreenNavigator
} from './InvitesScreenNavigator';

export const screens = [
  {
    path: 'home',
    name: 'Home',
    icon: 'stream',
    component: HomeLayout,
    layout: '/admin'
  },
  {
    path: 'channels',
    name: 'Home',
    icon: 'stream',
    component: ChatsLayout,
    layout: '/admin'
  },
  {
    path: 'threads',
    name: 'Threads',
    icon: 'pe-7s-upload',
    component: ThreadsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'principal',
    name: 'Principal',
    icon: 'clipboard-pencil',
    component: LedgerPartyListLayout,
    layout: '/admin'
  },
  {
    path: 'ledgerDetails',
    name: 'LedgerDetails',
    icon: 'clipboard-pencil',
    component: PartyLedgerDetails,
    layout: '/admin',
    hide: true
  },
  {
    path: 'invites',
    name: 'Invites',
    icon: 'pe-7s-upload',
    component: InvitesScreenNavigator,
    layout: '/admin'
  },
  {
    path: 'payments',
    name: 'Payments',
    icon: 'clipboard-pencil',
    component: PaymentsNavigator,
    layout: '/admin'
  },
  {
    path: 'chequeBookPartyList',
    name: 'ChequeBookPartyList',
    icon: 'clipboard-pencil',
    component: ChequeBookPartyListLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'chequeBookDetails',
    name: 'ChequeBookDetails',
    icon: 'clipboard-pencil',
    component: ChequeBookPartyLedgerDetails,
    layout: '/admin',
    hide: true
  },
  {
    path: 'hierarchy',
    name: 'Hierarchy',
    icon: 'clipboard-pencil',
    component: CustomerHierarchyNavigator,
    layout: '/admin',
    hide: true
  },
  {
    path: 'app',
    name: 'orderChat',
    icon: 'stream',
    component: ChatsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'details',
    name: 'ChannelDetails',
    icon: 'stream',
    component: ChatsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'orderApp',
    name: 'OrdersAppWebView',
    icon: 'stream',
    component: OrdersAppWebView,
    layout: '/admin',
    hide: true
  },
  {
    path: 'claimApp',
    name: 'ClaimsAppWebView',
    icon: 'stream',
    component: ClaimsAppWebView,
    layout: '/admin',
    hide: true
  },
  {
    path: 'invoices',
    name: 'eInvoice',
    icon: 'clipboard-pencil',
    component: EInvoiceLayout,
    layout: '/admin'
  },
  {
    path: 'reports',
    name: 'Reports',
    icon: 'stream',
    component: ReportsLayout,
    layout: '/admin'
  },
  // {
  //   path: 'paymentInvoices',
  //   name: 'PaymentInvoices',
  //   icon: 'clipboard-pencil',
  //   component: PaymentsNavigator,
  //   layout: '/admin'
  // },
  {
    path: 'settings',
    name: 'Settings',
    icon: 'icon-Settings',
    component: SettingsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'help',
    name: 'Help',
    icon: 'icon-Settings',
    component: HelpLayout,
    layout: '/admin',
    hide: true
  },

  {
    path: 'gstnReports',
    name: 'GSTNReports',
    icon: 'pe-7s-upload',
    component: GSTNReportsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'threadDetails',
    name: 'ThreadsChannelDetails',
    icon: 'stream',
    component: ThreadsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'teaminvites',
    name: 'Team Invites',
    icon: 'pe-7s-upload',
    component: TeamInvitesScreenNavigator,
    layout: '/admin',
    hide: true
  },
  {
    path: 'addchannel',
    name: 'Add channel',
    icon: 'pe-7s-upload',
    component: AddChannelLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'imports',
    name: 'imports',
    icon: 'pe-7s-upload',
    component: ImportLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'batchlog',
    name: 'batchlog',
    icon: 'pe-7s-upload',
    component: BatchLogsLayout,
    layout: '/admin',
    hide: true
  },
  {
    path: 'loginOnBehalf',
    name: 'loginOnBehalf',
    icon: 'pe-7s-upload',
    component: LoginOnBehalfLayout,
    layout: '/admin',
    hide: true
  }
];
