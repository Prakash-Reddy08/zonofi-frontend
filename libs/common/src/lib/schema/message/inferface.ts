import { z } from 'zod';
import {
  invoiceMessageSchema,
  mediaSchema,
  messageEnvelopeSchema,
  messagePayloadSchema,
  orderMessageSchema,
  paymentMessageSchema,
} from './message-schema';
import { componentsSchema, templateSchema } from './template-schema';

export type MessageEnvelope = z.infer<typeof messageEnvelopeSchema>;

export type MessagePayload = z.infer<typeof messagePayloadSchema>;

export type OrderMessage = z.infer<typeof orderMessageSchema>;

export type InvoiceMessage = z.infer<typeof invoiceMessageSchema>;

export type PaymentMessage = z.infer<typeof paymentMessageSchema>;

export type Media = z.infer<typeof mediaSchema>;

export type Template = z.infer<typeof templateSchema>;

export type Components = z.infer<typeof componentsSchema>;
