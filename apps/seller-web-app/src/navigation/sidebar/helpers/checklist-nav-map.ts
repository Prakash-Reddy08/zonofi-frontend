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
  'Generate WABA Link': {
    route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
    params: '',
    openDrawer: 'add',
  },
  'Review Campaign List': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    params: '',
    openDrawer: null,
  },
};

export const OpenPanelRouteMap: Record<string, Expanded> = {
  [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST]: 'panel1',
  [CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST]: 'panel2',
  [ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path]: 'panel3',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST]: 'panel4',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS]: 'panel4',
};
