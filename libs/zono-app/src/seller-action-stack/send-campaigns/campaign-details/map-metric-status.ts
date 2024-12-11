export const mapStatusValue = (metric?: Record<string, any>) => {
  if (!metric) {
    return 'Sending';
  }
  const statusMap: Record<string, string> = {
    IMPRESSIONS: 'Impression',
    ORDERED: 'Ordered',
    ENGAGED: 'Engaged',
    MESSAGE_SENT: 'Sent',
    MESSAGE_DELIVERED: 'Sent',
    MESSAGE_SEEN: 'Impression',
  };

  for (const key in metric) {
    if (statusMap[key as keyof typeof statusMap]) {
      return statusMap[key as keyof typeof statusMap];
    }
  }

  return 'Failed';
};
