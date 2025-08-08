import { Expanded } from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const CHECKLIST_NAV_MAP: Record<
  string,
  { route: string; params: string; openDrawer: 'add' | 'edit' | null }
> = {
  'Review Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: null,
  },
  'View and Edit Customers': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: 'edit',
  },
  'Add Customer': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    params: '',
    openDrawer: 'add',
  },
  'Review Product List': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: null,
  },
  'View and Edit Products': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: 'edit',
  },
  'Add Product': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    params: '',
    openDrawer: 'add',
  },
  // 'Generate WABA Link': {
  //   route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
  //   params: '',
  //   openDrawer: 'add',
  // },
  // 'WABA SignUp': {
  //   route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
  //   params: 'add',
  //   openDrawer: null,
  // },
  'Create Campaign': {
    route: ALL_ROUTES.JTBD_CREATE_CAMPAIGN.path,
    params: '',
    openDrawer: null,
  },
  'Test & Publish Campaign': {
    route: ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path,
    params: 'edit',
    openDrawer: null,
  },
  // 'Launch Campaign': {
  //   route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
  //   params: 'publish',
  //   openDrawer: null,
  // },
};
