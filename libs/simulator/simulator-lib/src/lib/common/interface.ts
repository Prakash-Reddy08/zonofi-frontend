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

export interface CountryObject {
  name: string;
  code: string;
  flag: string;
  dial_code: string;
  currency_code: string;
  time_zones: string[];
}
