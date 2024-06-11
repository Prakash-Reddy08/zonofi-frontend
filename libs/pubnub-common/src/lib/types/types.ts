import { UUIDMetadataObject, ObjectCustom } from 'pubnub';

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
