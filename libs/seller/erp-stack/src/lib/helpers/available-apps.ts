import { getS3AssetUrl } from '@zonofi/common';
import { AppListCodes } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

export interface AvailableApps {
  id: AppListCodes;
  title: string;
  subtitle?: string;
  description: string;
  logoSrc: string;
  isInstalled: boolean;
  isVisible?: boolean;
  isAvailable?: boolean;
  version?: string;
}
export const availableIntegrationApps: AvailableApps[] = [
  {
    id: AppListCodes.ZOTOKAPIS,
    title: "ZoSync API's",
    subtitle: 'Zötok',
    description:
      'Securely connect your applications to Zötok with comprehensive API access for smooth data exchange.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
    isAvailable: true,
  },
  {
    id: AppListCodes.ZOSYNC,
    title: 'ZoSync',
    subtitle: 'Zötok',
    description:
      'Download the ZoSync tool for seamless custom sync between your local files and the Zötok platform.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
    isAvailable: true,
  },
  {
    id: AppListCodes.TALLY,
    title: 'Tally',
    subtitle: 'Supported for Windows 7 & above',
    description:
      'Integrate your Tally ERP data with Zötok for real-time sync of invoices, ledgers, and reports.',
    logoSrc: SHARED_SVGS.TallyLogo,
    isInstalled: false,
    isVisible: false,
    isAvailable: true,
  },
  {
    id: AppListCodes.ZOHO,
    title: 'Zoho Books',
    subtitle: 'Zoho',
    description:
      'Connect your Zoho account to sync CRM, inventory, and finance data with the Zötok ecosystem.',
    logoSrc: getS3AssetUrl('zoho-icon.svg'),
    isInstalled: false,
    isVisible: false,
    isAvailable: true,
  },
  {
    id: AppListCodes.SHOPIFY,
    title: 'Shopify',
    subtitle: 'Shopify',
    description:
      'Sync your Shopify store data, including products, orders, and customers, with Zötok easily.',
    logoSrc: SHARED_SVGS.ShopifyIcon,
    isInstalled: false,
    isVisible: false,
    isAvailable: false,
  },
  {
    id: AppListCodes.ODOO,
    title: 'Oodu',
    subtitle: 'Oodu',
    description:
      'Integrate Oodu ERP with Zötok to manage business processes across sales, inventory, and finance.',
    logoSrc: SHARED_SVGS.OoduIcon,
    isInstalled: false,
    isVisible: false,
    isAvailable: false,
  },
  {
    id: AppListCodes.RAZORPAY,
    title: 'Razorpay',
    subtitle: 'Razorpay',
    description:
      'Enable secure online payment collection and automatically sync transactions to your Zötok account.',
    logoSrc: SHARED_SVGS.RazorpayIcon,
    isInstalled: false,
    isVisible: false,
    isAvailable: true,
  },
  {
    id: AppListCodes.GOOGLESHEETS,
    title: 'Google Sheets',
    subtitle: 'Google Sheets',
    description:
      'Import and sync data directly from your Google Sheets to Zötok for real-time updates and reporting.',
    logoSrc: SHARED_SVGS.GoogleSheetIcon,
    isInstalled: false,
    isVisible: false,
    isAvailable: false,
  },
];
