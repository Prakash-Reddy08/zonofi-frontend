import { CampaignStatusDataMap } from '../../types';

export const mapStatusValue = (metric?: Record<string, any>): string => {
  if (!metric) {
    return 'Sending';
  }
  const keys = Object.keys(metric) as (keyof typeof CampaignStatusDataMap)[];

  for (const key of keys) {
    if (key in CampaignStatusDataMap) {
      return CampaignStatusDataMap[key];
    }
  }

  return 'Failed';
};
