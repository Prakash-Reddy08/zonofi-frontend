import {
  /*ALL_ROUTES,*/ ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { CSSProperties } from 'react';

export const redirectChecklistRoutes: Record<
  string,
  { route: string; action?: boolean | string }
> = {
  'Build Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    action: false,
  },
  'Create Your Digital Catalog': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    action: false,
  },
  // 'Setup WABA': {
  //   route: ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path,
  //   action: 'startWABATour',
  // },
  'Launch Your Campaign': {
    route: ALL_ROUTES.CAMPAIGN_JTBD_CREATION.path,
    action: true,
  },
};

export const mainChecklistItems = [
  {
    name: 'Build Customer List',
    description:
      'Upload your customer list to send bulk WhatsApp campaigns from your ZöTok account. Perfect for reaching new and existing customers with ease.',
    buttonName: 'Build Customers',
    imageKey: 'BuildCustomer',
    panel: 'panel1',
    order: 1,
    checklistItems: [1, 2, 3],
  },
  {
    name: 'Create Your Digital Catalog',
    description:
      'Add products with images to build a WhatsApp catalog. Features add-to-cart and checkout for seamless ordering. Share directly with customers to simplify sales.',
    buttonName: 'Build Catalogue',
    imageKey: 'ManageCatalogue',
    panel: 'panel2',
    order: 2,
    checklistItems: [4, 5, 6],
  },
  // {
  //   name: 'Setup WABA',
  //   description:
  //     'Connect your Meta WhatsApp Business Account to ZöTok. Send bulk messages and take orders effortlessly. No account? We’ll create one!',
  //   buttonName: 'Setup WABA',
  //   imageKey: 'SetupWABA',
  //   panel: 'panel3',
  //   order: 3,
  //   checklistItems: [7, 8],
  // },
  {
    name: 'Launch Your Campaign',
    description:
      'Select a product, customer list, and campaign template, then hit send. Publish across WhatsApp, Facebook, and Instagram from one platform.',
    buttonName: 'Publish',
    imageKey: 'PublishCampaign',
    panel: 'panel4',
    order: 3,
    checklistItems: [7, 8, 9],
  },
];

export const checklistItemToTitleMap = {
  1: 'Build Customer List',
  2: 'Create Your Digital Catalog',
  // 3: 'Setup WABA',
  3: 'Launch Your Campaign',
};

export const completionModalNextItemMap: Record<number, string | null> = {
  1: 'Manage Catalogue Listing',
  // 2: 'Setup your WABA account',
  2: 'publishing your campaign',
  3: null,
};

export const checklistItemIndexMap: Record<number, number[]> = {
  1: [1, 2, 3],
  2: [4, 5, 6],
  // 3: [7, 8],
  3: [7, 8, 9],
};

export const arrowDirectionMap: Record<string, CSSProperties> = {
  'left-start': { top: '12px', left: '-5px' },
  'right-start': { top: '12px', right: '-5px' },
  'left-end': { bottom: '12px', left: '-5px' },
  'right-end': { bottom: '12px', right: '-5px' },
  'left-center': { top: '45%', left: '-5px' },
  'right-center': { top: '45%', right: '-5px' },
  'top-start': { left: '12px', top: '-5px' },
  'top-end': { right: '12px', top: '-5px' },
  'bottom-start': { left: '12px', bottom: '-5px' },
  'bottom-end': { right: '12px', bottom: '-5px' },
  'bottom-center': { left: '45%', bottom: '-5px' },
};
