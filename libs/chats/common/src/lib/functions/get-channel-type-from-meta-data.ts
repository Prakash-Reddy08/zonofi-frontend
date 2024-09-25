import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';

export const getTypeFromCustomMetadata = (type: string): string => {
  switch (type) {
    case 'zo.ai':
      return ChannelTypeEnum.ZOAI;
    case 'groupthread':
      return ChannelTypeEnum.GROUPTHREAD;
    case 'issuethread':
      return ChannelTypeEnum.ISSUETHREAD;
    case 'customerthread':
      return ChannelTypeEnum.CUSTOMERTHREAD;
    default:
      return ChannelTypeEnum.THREAD;
  }
};
