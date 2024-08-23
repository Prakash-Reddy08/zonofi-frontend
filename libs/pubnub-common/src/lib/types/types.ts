import { UUIDMetadataObject, ObjectCustom } from 'pubnub';
import { z } from 'zod';
import { messageTemplateSchema } from '../schema';

export type UserEntity = UUIDMetadataObject<ObjectCustom>;

export type MsgTemplate = z.infer<typeof messageTemplateSchema>;
