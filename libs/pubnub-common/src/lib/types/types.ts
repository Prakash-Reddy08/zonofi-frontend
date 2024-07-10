import { UUIDMetadataObject, ObjectCustom } from 'pubnub';
import { z } from 'zod';
import { messageTemplateSchema } from '../schema';

export type UserEntity = UUIDMetadataObject<ObjectCustom>;

export enum ImageType {
  SVG = 'svg',
  GIF = 'gif',
  JPEG = 'jpeg',
  JPG = 'jpg',
  PNG = 'png',
  WEBP = 'webp',
  BMP = 'bmp',
  WHATSAPP_IMAGE = 'whatsapp-image',
  SEND_PAYMENT_REQUEST_QR = 'sendPaymentRequestQR',
}

export type MsgTemplate = z.infer<typeof messageTemplateSchema>;
