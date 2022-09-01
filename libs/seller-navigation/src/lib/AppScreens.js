import Chats from '../Layouts/Web/Channels';
import GSTNReports from '../Layouts/Web/GSTNReports';
import Ledger from '../Layouts/Web/Ledger/LedgerPartyList';
import LedgerDetails from '../Layouts/Web/Ledger/PartyLedgerDetails';
import Invoice from '../Layouts/Web/Einvoices';
import Settings from '../Layouts/Web/Settings';
import {
  InvitesScreenNavigator,
  TeamInvitesScreenNavigator,
} from './InvitesScreenNavigator';
import Help from '../Layouts/Web/Help';
import AddChannel from '../Layouts/Web/AddChannel';
import Imports from '../Layouts/Web/Imports';
import OrdersAppWebView from '../Layouts/Web/AppsWebView/Orders';
import ClaimsAppWebView from '../Layouts/Web/AppsWebView/Claims';
import BatchLogs from '../Layouts/Web/Imports/BatchLogs';
import ChequeBookPartyList from 'Layouts/Web/ChequeBook/ChequeBookPartyList';
import ChequeBookDetails from 'Features/ChequeBook/ChequeBookDetails';
import LoginOnBehalfLayout from 'Layouts/Web/LoginOnBehalf';
import ThreadsLayout from 'Layouts/Web/Threads';
import { CustomerHierarchyNavigator } from './CustomerHierarchyNavigator';
import PaymentsNavigator from './PaymentsNavigator';
import DashboardHomeLayout from 'Layouts/Web/DashboardHome';
import HomeLayout from 'Layouts/Web/Home';
import ReportsLayout from '../Layouts/Web/Reports';

const appScreens = [
  {
    path: 'home',
    name: 'Home',
    icon: 'stream',
    component: HomeLayout,
    layout: '/admin',
  },
  {
    path: 'channels',
    name: 'Home',
    icon: 'stream',
    component: Chats,
    layout: '/admin',
  },
  {
    path: 'threads',
    name: 'Threads',
    icon: 'pe-7s-upload',
    component: ThreadsLayout,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'principal',
    name: 'Principal',
    icon: 'clipboard-pencil',
    component: Ledger,
    layout: '/admin',
  },
  {
    path: 'ledgerDetails',
    name: 'LedgerDetails',
    icon: 'clipboard-pencil',
    component: LedgerDetails,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'invites',
    name: 'Invites',
    icon: 'pe-7s-upload',
    component: InvitesScreenNavigator,
    layout: '/admin',
  },
  {
    path: 'payments',
    name: 'Payments',
    icon: 'clipboard-pencil',
    component: PaymentsNavigator,
    layout: '/admin',
  },
  {
    path: 'chequeBookPartyList',
    name: 'ChequeBookPartyList',
    icon: 'clipboard-pencil',
    component: ChequeBookPartyList,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'chequeBookDetails',
    name: 'ChequeBookDetails',
    icon: 'clipboard-pencil',
    component: ChequeBookDetails,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'hierarchy',
    name: 'Hierarchy',
    icon: 'clipboard-pencil',
    component: CustomerHierarchyNavigator,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'app',
    name: 'orderChat',
    icon: 'stream',
    component: Chats,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'details',
    name: 'ChannelDetails',
    icon: 'stream',
    component: Chats,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'orderApp',
    name: 'OrdersAppWebView',
    icon: 'stream',
    component: OrdersAppWebView,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'claimApp',
    name: 'ClaimsAppWebView',
    icon: 'stream',
    component: ClaimsAppWebView,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'invoices',
    name: 'eInvoice',
    icon: 'clipboard-pencil',
    component: Invoice,
    layout: '/admin',
  },
  {
    path: 'reports',
    name: 'Reports',
    icon: 'stream',
    component: ReportsLayout,
    layout: '/admin',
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
    component: Settings,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'help',
    name: 'Help',
    icon: 'icon-Settings',
    component: Help,
    layout: '/admin',
    hide: true,
  },

  {
    path: 'gstnReports',
    name: 'GSTNReports',
    icon: 'pe-7s-upload',
    component: GSTNReports,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'threadDetails',
    name: 'ThreadsChannelDetails',
    icon: 'stream',
    component: ThreadsLayout,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'teaminvites',
    name: 'Team Invites',
    icon: 'pe-7s-upload',
    component: TeamInvitesScreenNavigator,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'addchannel',
    name: 'Add channel',
    icon: 'pe-7s-upload',
    component: AddChannel,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'imports',
    name: 'imports',
    icon: 'pe-7s-upload',
    component: Imports,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'batchlog',
    name: 'batchlog',
    icon: 'pe-7s-upload',
    component: BatchLogs,
    layout: '/admin',
    hide: true,
  },
  {
    path: 'loginOnBehalf',
    name: 'loginOnBehalf',
    icon: 'pe-7s-upload',
    component: LoginOnBehalfLayout,
    layout: '/admin',
    hide: true,
  },
];

export default appScreens;
