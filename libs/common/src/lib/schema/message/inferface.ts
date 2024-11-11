import { z } from 'zod';
import {
  invoiceMessageSchema,
  mediaSchema,
  messageActionSchema,
  messageEnvelopeSchema,
  messagePayload,
  orderMessageSchema,
  paymentMessageSchema,
  userSchema,
} from './message-schema';
import {
  componentSchema,
  mappedTemplateSchema,
  messageTemplateSchema,
  noIntentTemplateSchema,
  parameterSchema,
  templateComponents,
  templateParams,
  templateSchema,
} from './template-schema';
import {
  invoiceListItemSchema,
  pricelistItemSchema,
} from './list-message-schema';
import { invoiceArraySchema } from './payment-schema';
import { campaignSchema } from './campaign-schema';
import { interactiveSchema } from './interactive-template-schema';

export type MessageEnvelope = z.infer<typeof messageEnvelopeSchema>;

export type MessagePayload = z.infer<typeof messagePayload>;

export type MessageAction = z.infer<typeof messageActionSchema>;

export type MsgUsrData = z.infer<typeof userSchema>;

export type OrderMessage = z.infer<typeof orderMessageSchema>;

export type InvoiceMessage = z.infer<typeof invoiceMessageSchema>;

export type PaymentMessage = z.infer<typeof paymentMessageSchema>;

export type Media = z.infer<typeof mediaSchema>;

export type MsgTemplate = z.infer<typeof messageTemplateSchema>;

export type TemplateParameters = z.infer<typeof parameterSchema>;

export type TemplateParams = z.infer<typeof templateParams>;

export type TemplateComponent = z.infer<typeof componentSchema>;

export type TemplateComponents = z.infer<typeof templateComponents>;

export type Template = z.infer<typeof templateSchema>;

export type InvoiceListItem = z.infer<typeof invoiceListItemSchema>;

export type PriceListItem = z.infer<typeof pricelistItemSchema>;

export type MappedTemplate = z.infer<typeof mappedTemplateSchema>;

export type PaymentInvoiceData = z.infer<typeof invoiceArraySchema>;

export type NoIntentTemplate = z.infer<typeof noIntentTemplateSchema>;

export type CampaignMessage = z.infer<typeof campaignSchema>;

export type WhatsAppInteractive = z.infer<typeof interactiveSchema>;
