import ConversationsIcon from '../../../assets/svgs/conversations.svg';
import OrdersIcon from '../../../assets/svgs/order.svg';
import OrdersDashboardIcon from '../../../assets/svgs/order-dashboard.svg';
import ManagePriceIcon from '../../../assets/svgs/manage-price.svg';
import PaymentIcon from '../../../assets/svgs/payment.svg';
import CustomersIcon from '../../../assets/svgs/customers.svg';
import DaybookIcon from '../../../assets/svgs/daybook-icon.svg';
import UploadSummaryIcon from '../../../assets/svgs/upload-icon.svg';
import DispatchNote from '../../../assets/svgs/dispatch-note.svg';

import {
  FIELD_OPS_ROUTES,
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '@zonofi/seller-hub';

import moment from 'moment';

export interface DrawerItems {
  label: string;
  fullMatch?: boolean;
  icon?: string;
  route?: string;
  isExpanded?: boolean;
  children?: Omit<DrawerItems, 'children' | 'isExpanded'>[];
}

const today = moment().format('DD-MM-YYYY');
const week = moment().subtract(7, 'days').format('DD-MM-YYYY');

export const DRAWER_ITEMS: DrawerItems[] = [
  {
    label: 'Conversations',
    icon: ConversationsIcon,
    route: SELLER_WEBAPP_ROUTES.CONVERSATION_LIST,
  },
  {
    label: 'Active Customers',
    icon: CustomersIcon,
    route: SELLER_WEBAPP_ROUTES.CUSTOMERS_LIST,
  },
  {
    label: 'Orders to Accept',
    icon: OrdersIcon,
    route: SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
  },
  {
    label: 'Order Dashboard',
    icon: OrdersDashboardIcon,
    isExpanded: false,
    children: [
      {
        label: 'Pending Acceptance',
        route: SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
      },
      {
        label: 'Ready to Dispatch',
        route: SELLER_WEBAPP_ROUTES.FULFILLED_ORDERS_LIST,
      },
      { label: 'Search Orders', route: SELLER_WEBAPP_ROUTES.ORDERS_LIST },
      {
        label: "Today's Orders",
        route: `${SELLER_WEBAPP_ROUTES.ORDERS_LIST}?startDate=${today}&endDate=${today}`,
        fullMatch: true,
      },
      {
        label: "This Week's Orders",
        route: `${SELLER_WEBAPP_ROUTES.ORDERS_LIST}?startDate=${week}&endDate=${today}`,
        fullMatch: true,
      },
    ],
  },
  {
    label: 'Manage Pricing',
    icon: ManagePriceIcon,
    isExpanded: false,
    children: [
      {
        label: 'Product Availability',
        route: SELLER_WEBAPP_ROUTES.PRODUCT_AVAILABILITY,
      },
      { label: 'Global Product Prices', route: SELLER_WEBAPP_ROUTES.PRICING },
      {
        label: 'Share Catalog',
        route: SELLER_WEBAPP_SHARE_ROUTES.SHARE_AVAILABILTY,
      },
      {
        label: 'Customer Pricing',
        route: SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING,
      },
    ],
  },
  {
    label: 'Payments & Invoices',
    icon: PaymentIcon,
    isExpanded: false,
    children: [
      { label: 'Collect Payment', route: SELLER_WEBAPP_ROUTES.PAYMENT },
      { label: 'Accept Payment', route: SELLER_WEBAPP_ROUTES.ACCEPT_PAYMENTS },
      { label: 'Send Invoices', route: SELLER_WEBAPP_ROUTES.INVOICES_LIST },
      { label: 'Upload Invoice', route: SELLER_WEBAPP_ROUTES.UPLOAD_INVOICE },
      {
        label: 'Upload Dispatch Note',
        route: SELLER_WEBAPP_ROUTES.UPLOAD_DISPATCH_NOTE,
      },
    ],
  },
  {
    label: 'Ledger',
    icon: PaymentIcon,
    route: SELLER_WEBAPP_ROUTES.SEND_LEDGER,
  },
  {
    label: 'Dispatch Notes',
    icon: DispatchNote,
    route: SELLER_WEBAPP_ROUTES.DISPATCH_NOTES,
  },
  {
    label: 'Create Order',
    icon: OrdersIcon,
    route: SELLER_WEBAPP_ROUTES.CREATE_ORDER,
  },
];

export const FIELD_OPS_DRAWER_ITEMS: DrawerItems[] = [
  {
    label: 'Upload Summary',
    icon: UploadSummaryIcon,
    route: FIELD_OPS_ROUTES.UPLOAD,
  },
  {
    label: 'Customers',
    icon: CustomersIcon,
    route: FIELD_OPS_ROUTES.CUSTOMER_LIST,
  },
  {
    label: 'Daybook',
    icon: DaybookIcon,
    isExpanded: false,
    children: [
      {
        label: 'Orders',
        icon: DaybookIcon,
        route: FIELD_OPS_ROUTES.ORDERS_LIST,
      },
      {
        label: 'Invoices',
        icon: DaybookIcon,
        route: FIELD_OPS_ROUTES.INVOICES_LIST,
      },
      {
        label: 'Payments',
        icon: DaybookIcon,
        route: FIELD_OPS_ROUTES.PAYMENT,
      },
      {
        label: 'Dispatch Notes',
        icon: DaybookIcon,
        route: FIELD_OPS_ROUTES.DISPATCH_NOTES,
      },
      // {
      //   label: 'Checkins',
      //   icon: DaybookIcon,
      //   route: FIELD_OPS_ROUTES.CHECKINS,
      // },
    ],
  },
];
