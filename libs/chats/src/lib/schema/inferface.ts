import { z } from 'zod';
import {
  invoiceMessageSchema,
  messageEnvelopeSchema,
  orderMessageSchema,
} from './message-schema';
import { componentsSchema, templateSchema } from './template-schema';

export type MessageEnvelope = z.infer<typeof messageEnvelopeSchema>;

export type OrderMessage = z.infer<typeof orderMessageSchema>;

export type InvoiceMessage = z.infer<typeof invoiceMessageSchema>;

export type Template = z.infer<typeof templateSchema>;

export type Components = z.infer<typeof componentsSchema>;
