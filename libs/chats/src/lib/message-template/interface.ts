export interface MessageEnvelope {
  channel: string;
  message: MessagePayload;
  timetoken: string | number;
  messageType?: string | number;
  publisher?: string;
  uuid?: string;
  actions: MessageAction;
}

interface Action {
  uuid: string;
  actionTimetoken: string | number;
}

export type MessageAction = Record<string, Record<string, Array<Action>>>;

export interface MessagePayload {
  medium?: string;
  type: string;
  _v?: number;
  sId: string;
  cAt?: number | string;
  source: string;
  chnType?: string;
  text?: string;
  data?: any;
  template?: Template;
  buyerDetails?: BuyerDetails;
  sellerDetails?: BuyerDetails;
  _id?: string;
  latestTransactionMessage?: string;
  user: User;
  updateType?: string;
  cId?: string;
  userDetails?: User;
  status?: string;
  productNotFound?: boolean;
  token?: string;
}

interface User {
  city?: null | string;
  contentType?: null | string;
  firstName?: null | string;
  userType?: null | string;
  mobile?: string;
  lastName?: null | string;
  id?: string;
  phone?: string;
  address?: null | string;
  subtitle?: null | string;
  profilePic?: null | string;
  email?: string;
  fName?: string;
}

interface BuyerDetails {
  id: string;
  spaceName: string;
}

// TEMPLATE INTEFACE
export type ComponentType = 'HEADER' | 'BODY' | 'BUTTONS';
export type FormatType = 'IMAGE';

export interface Template {
  name: string;
  components: Components[];
  language: string;
  status: string;
  category: string;
  id: string;
}

export interface Components {
  type: ComponentType;
  format?: FormatType;
  parameters?: string[];
  text?: string;
  buttons?: Button[];
}

interface Button {
  type: string;
  text: string;
  url: string;
  parameters: string[];
}
