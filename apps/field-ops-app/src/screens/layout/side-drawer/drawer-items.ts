import CustomersIcon from '../../../assets/svgs/customers.svg';
import DaybookIcon from '../../../assets/svgs/daybook-icon.svg';
import UploadSummaryIcon from '../../../assets/svgs/upload-icon.svg';
import ClockInIcon from '../../../assets/svgs/clock-In.svg';
import PaymentIcon from '../../../assets/svgs/payment.svg';
import UserIcon from '../../../assets/svgs/user-icon.svg';

import { FIELD_OPS_ROUTES } from '@zonofi/seller-hub';

export interface DrawerItems {
  label: string;
  fullMatch?: boolean;
  icon?: string;
  route?: string;
  isExpanded?: boolean;
  actionType?: string;
  sublabel?: string;
  children?: Omit<DrawerItems, 'children' | 'isExpanded'>[];
}

export const FIELD_OPS_DRAWER_ITEMS: DrawerItems[] = [
  // {
  //   label: 'Upload Summary',
  //   icon: UploadSummaryIcon,
  //   route: FIELD_OPS_ROUTES.UPLOAD,
  // },
  {
    label: 'Beat Plan',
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
  {
    label: 'Add/view Customers',
    icon: UserIcon,
    route: FIELD_OPS_ROUTES.ADD_CUSTOMER_LIST,
  },
  {
    label: 'Clock In',
    icon: ClockInIcon,
    actionType: 'CLOCK_TOGGLE',
    sublabel: '',
  },
];
