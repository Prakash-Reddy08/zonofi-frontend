export enum PaymentStatusCode {
  PAID = 'P',
  SENT = 'SNT',
  FAILED = 'F',
  CREATED = 'C',
  CONFIRMED = 'CNF',
  Cancelled = 'N',
  Settled = 'SS',
  Settlment_Initiated = 'SSI',
}

export enum DispatchStatus {
  DELIVERED = 'Delivered',
  DISPATCHED = 'Dispatched',
}

export enum DispatchNoteEnum {
  INVOICE = 'Invoice',
  LORRY_RECEIPT = 'Lorry Receipt',
  COURIER_RECEIPT = 'Courier Receipt',
  E_WAY_BILL = 'E Way Bill',
  DELIVERY_CHALLAN = 'Delivery Challan',
}

export enum VisitLocationStatus {
  CORRECT = 'correct',
  INCORRECT = 'incorrect',
  UNAVAILABLE = 'unavailable',
}

export enum AppName {
  SELLER = 'SELLER',
  FIELD_COLLECT = 'FIELD_COLLECT',
  ZONO_MONEY = 'ZONO_MONEY',
  ZONO_DIGITAL = 'zono-digital',
}

export enum DevicePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  WEB = 'WEB',
  APP = 'APP',
}
