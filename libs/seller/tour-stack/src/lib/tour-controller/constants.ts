import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const redirectChecklistRoutes = {
  'Build Customer List': {
    route: CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST,
    action: false,
  },
  'Create Your Digital Catalog': {
    route: CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST,
    action: false,
  },
  'Set Up WABA': {
    route: ALL_ROUTES.HOME_PAGE.path,
    action: 'startWABATour',
  },
  'Launch Your Campaign': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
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
  },
  {
    name: 'Create Your Digital Catalog',
    description:
      'Add products with images to build a WhatsApp catalog. Features add-to-cart and checkout for seamless ordering. Share directly with customers to simplify sales.',
    buttonName: 'Build Catalogue',
    imageKey: 'ManageCatalogue',
    panel: 'panel2',
    order: 2,
  },
  {
    name: 'Set Up WABA',
    description:
      'Connect your Meta WhatsApp Business Account to ZöTok. Send bulk messages and take orders effortlessly. No account? We’ll create one!',
    buttonName: 'SetupWABA',
    imageKey: 'SetupWABA',
    panel: 'panel3',
    order: 3,
  },
  {
    name: 'Launch Your Campaign',
    description:
      'Select a product, customer list, and campaign template, then hit send. Publish across WhatsApp, Facebook, and Instagram from one platform.',
    buttonName: 'Publish',
    imageKey: 'PublishCampaign',
    panel: 'panel4',
    order: 4,
  },
];
