import { CampaignStatusDataMap } from '../../types';

export const mapStatusValue = (metric?: Record<string, any>): string => {
  if (!metric) {
    return 'Sending';
  }
  const keys = Object.keys(metric) as (keyof typeof CampaignStatusDataMap)[];

  if (keys.includes('ordered')) {
    return CampaignStatusDataMap['ordered'];
  } else if (keys.includes('engaged')) {
    return CampaignStatusDataMap['engaged'];
  } else if (keys.includes('MESSAGE_SEEN')) {
    return CampaignStatusDataMap['MESSAGE_SEEN'];
  } else if (keys.includes('MESSAGE_SENT')) {
    return CampaignStatusDataMap['MESSAGE_SENT'];
  } else {
    return 'Failed';
  }
};
