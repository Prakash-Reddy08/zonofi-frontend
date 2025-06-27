import { ALL_ROUTES, CFA_COMMERCE_APP_ROUTES } from '@zonofi/shared';

export const mainChecklistItems = [
  {
    name: 'Build Customer List',
    description:
      'Upload your customer list to send bulk WhatsApp campaigns from your ZöTok account. Perfect for reaching new and existing customers with ease.',
    buttonName: 'Build Customers',
    imageKey: 'BuildCustomer',
    panel: 'panel1',
    initialChecklistItemToBeActive: 1,
    checklistItems: [1, 2, 3],
  },
  {
    name: 'Create Your Digital Catalog',
    description:
      'Add products with images to build a WhatsApp catalog. Features add-to-cart and checkout for seamless ordering. Share directly with customers to simplify sales.',
    buttonName: 'Build Catalogue',
    imageKey: 'ManageCatalogue',
    panel: 'panel2',
    initialChecklistItemToBeActive: 4,
    checklistItems: [4, 5, 6],
  },
  // {
  //   name: 'Setup WABA',
  //   description:
  //     'Connect your Meta WhatsApp Business Account to ZöTok. Send bulk messages and take orders effortlessly. No account? We’ll create one!',
  //   buttonName: 'Setup WABA',
  //   imageKey: 'SetupWABA',
  //   panel: 'panel3',
  //   initialChecklistItemToBeActive: 7,
  //   checklistItems: [7, 8],
  // },
  {
    name: 'Launch Your Campaign',
    description:
      'Select a product, customer list, and campaign template, then hit send. Publish across WhatsApp, Facebook, and Instagram from one platform.',
    buttonName: 'Launch',
    imageKey: 'PublishCampaign',
    panel: 'panel4',
    initialChecklistItemToBeActive: 7,
    checklistItems: [7, 8, 9],
  },
];

export const RedirectChecklistRoutes = {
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
  //   action: false,
  // },
  'Launch Your Campaign': {
    route: CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST,
    action: true,
  },
};
