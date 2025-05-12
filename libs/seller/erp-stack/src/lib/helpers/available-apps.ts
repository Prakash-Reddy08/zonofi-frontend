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
}
export const availableIntegrationApps: AvailableApps[] = [
  {
    id: AppListCodes.ZOTOKAPIS,
    title: "Zōtok API's",
    subtitle: 'Last generated on 31 Mar 2025',
    description:
      'Securely connect your applications to Zötok with comprehensive API access for smooth data exchange.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
  },
  {
    id: AppListCodes.ZOSYNC,
    title: 'ZoSync',
    subtitle: 'Supported for Windows 10',
    description:
      'Download the ZoSync tool for seamless custom sync between your local files and the Zötok platform.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
  },
  {
    id: AppListCodes.TALLY,
    title: 'Tally',
    subtitle: 'Supported for Windows 10',
    description:
      'Integrate your Tally ERP data with Zötok for real-time sync of invoices, ledgers, and reports.',
    logoSrc: SHARED_SVGS.TallyLogo,
    isInstalled: false,
    isVisible: false,
  },
];
