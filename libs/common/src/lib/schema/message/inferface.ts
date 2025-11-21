import { z } from 'zod';
import {
  actionSchema,
  actionValueSchema,
  contactSchema,
  invoiceMessageSchema,
  locationSchema,
  mediaSchema,
  messageActionSchema,
  messageEnvelopeSchema,
  messagePayload,
  orderMessageSchema,
  paymentMessageSchema,
  userSchema,
} from './message-schema';
import {
  mappedTemplateSchema,
  messageTemplateSchema,
  noIntentTemplateSchema,
  parameterSchema,
  sendMsgTemplateSchema,
  templateComponents,
  templateSchema,
  templateSchemaV3,
} from './template-schema';
import {
  invoiceListItemSchema,
  pricelistItemSchema,
} from './list-message-schema';
import { invoiceArraySchema } from './payment-schema';
import { campaignSchema } from './campaign-schema';
import {
  buttonsActionSchema,
  ctaUrlSchema,
  flowActionSchema,
  interactiveSchema,
  listActionSchema,
} from './interactive-template-schema';
import { TemplateButtonTypeEnum } from './enum';
import { contactTemplateSchema } from './contact-message-schema';

export type MessageEnvelope = z.infer<typeof messageEnvelopeSchema>;

export type MessagePayload = z.infer<typeof messagePayload>;

export type MessageAction = z.infer<typeof messageActionSchema>;

export type MessageActionValue = z.infer<typeof actionValueSchema>;

export type ActionData = z.infer<typeof actionSchema>;

export type MsgUsrData = z.infer<typeof userSchema>;

export type OrderMessage = z.infer<typeof orderMessageSchema>;

export type InvoiceMessage = z.infer<typeof invoiceMessageSchema>;

export type PaymentMessage = z.infer<typeof paymentMessageSchema>;

export type Media = z.infer<typeof mediaSchema>;

export type MsgTemplate = z.infer<typeof messageTemplateSchema>;

export type TemplateComponents = z.infer<typeof templateComponents>;

export type Template = z.infer<typeof templateSchema>;

export type WhatsappTemplateData = z.infer<typeof templateSchemaV3>;

export type InvoiceListItem = z.infer<typeof invoiceListItemSchema>;

export type PriceListItem = z.infer<typeof pricelistItemSchema>;

export type MappedTemplate = z.infer<typeof mappedTemplateSchema>;

export type PaymentInvoiceData = z.infer<typeof invoiceArraySchema>;

export type NoIntentTemplate = z.infer<typeof noIntentTemplateSchema>;

export type CampaignMessage = z.infer<typeof campaignSchema>;

export type WhatsAppInteractive = z.infer<typeof interactiveSchema>;

export type InteractiveListAction = z.infer<typeof listActionSchema>;

export type InteractiveButtonAction = z.infer<typeof buttonsActionSchema>;

export type InteractiveCtaUrlAction = z.infer<typeof ctaUrlSchema>;

export type InteractiveFlowAction = z.infer<typeof flowActionSchema>;

export type Parameters = z.infer<typeof parameterSchema>;

export type ContactsTemplate = z.infer<typeof contactTemplateSchema>;

export type ContactItem = z.infer<typeof contactSchema>;

export type LocationItem = z.infer<typeof locationSchema>;

export type SendMsgTemplate = z.infer<typeof sendMsgTemplateSchema>;

export interface MenuItem {
  title: string;
  description: string;
}
export interface TemplateButtons {
  type: TemplateButtonTypeEnum;
  text: string;
  onPress: () => void;
  color?: string;
  condition: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  permissions: string[];
  navigateTo?: string;
  menuItems?: MenuItem[];
}
