import { CampaignStatusMap } from '../../types';

export const mapStatusValue = (metric?: Record<string, any>): string => {
  if (!metric) {
    return 'Sending';
  }
  // const keys = Object.keys(metric);
  for (const key in metric) {
    if (CampaignStatusMap[key as keyof typeof CampaignStatusMap]) {
      return CampaignStatusMap[key as keyof typeof CampaignStatusMap];
    }
  }

  return 'Failed';
};
