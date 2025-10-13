export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size?: number;
  data?: any;
  type?: string;
}

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export type BannerTypeKeys =
  | 'impression'
  | 'engaged'
  | 'order_draft'
  | 'order_submitted'
  | 'order_approved';

export type BannerData = Record<BannerTypeKeys, BannerProps>;

export interface BannerProps {
  displayText: string;
  icon: string;
  color: string;
}

export interface PresignedUrlPayload {
  cntType: string;
  name: string;
  messageId: string;
  method: 'get' | 'put';
  channelId?: string;
  type?: string;
}

export type GenerateLinkParams =
  | {
      documentType: string;
      entityId?: string;
      mimeType?: string;
      subType?: string;
    }
  | { id: string; waConfigId: string }
  | {
      cntType: string;
      name: string;
      messageId: string;
    };

export interface FileParams {
  link?: string;
  filename?: string;
  caption?: string;
  generateLinkParams?: GenerateLinkParams;
}

export interface CountryObject {
  name: string;
  code: string;
  flag: string;
  dial_code: string;
  currency_code: string;
  time_zones: string[];
}
