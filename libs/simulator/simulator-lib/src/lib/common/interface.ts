import { WidgetMessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';

export interface MenuItem {
  title: string;
  description: string;
}
export interface ReplyData {
  key: string | number;
  msgId: string;
  replyForMessage: WidgetMessageEnvelope;
}

export enum SimulatorScreenEnum {
  'WHATSAPP' = 'whatsapp',
  'ZONOMONEY' = 'zono_money',
}
