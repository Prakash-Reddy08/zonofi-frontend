import { messageEnvelopeSchema } from './message-schema';

import { z } from 'zod';

const labelsSchema = z.object({
  placeholder: z.string(),
});

const optionsSchema = z.object({
  labels: labelsSchema,
  variableId: z.string().optional(),
  isMaskInput: z.boolean().optional(),
  maskType: z.string().optional(),
  maskValue: z.string().optional(),
  characterLimit: z.number().optional(),
});

export const inputSchema = z.object({
  id: z.string(),
  type: z.string(),
  hideInput: z.boolean().optional(),
  options: optionsSchema,
});

export const widgetMessageSchema = messageEnvelopeSchema.extend({
  inputs: z.array(inputSchema).optional(),
});
