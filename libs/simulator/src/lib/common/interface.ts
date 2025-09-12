import { MessageEnvelope } from '@zonofi/common/schema/message/inferface';

export interface MenuItem {
  title: string;
  description: string;
}
export interface ReplyData {
  key: string | number;
  msgId: string;
  replyForMessage: MessageEnvelope;
}

export enum SimulatorScreenEnum {
  'WHATSAPP' = 'whatsapp',
  'ZONOMONEY' = 'zono_money',
}
