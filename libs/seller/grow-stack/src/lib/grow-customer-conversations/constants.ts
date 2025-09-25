export type TagsKey =
  | 'order'
  | 'financial'
  | 'support'
  | 'personal'
  | 'urgent'
  | 'custom';

export const TAGS_MAP: Record<TagsKey, string[]> = {
  order: [
    'create_order',
    'modify_order',
    'cancel_order',
    'order_enquiry',
    'product_enquiry',
    'delivery_enquiry',
    'stock_update',
    'negotiation',
    'discount',
  ],
  financial: [
    'payment',
    'invoice',
    'ledger',
    'return',
    'credit_note',
    'refund',
  ],
  support: ['issue', 'support_request', 'query'],
  personal: [],
  urgent: [],
  custom: [],
};

export const TagsIcon: Record<TagsKey, string> = {
  order: '📦',
  financial: '💰',
  support: '🛠️',
  personal: '✋',
  urgent: '🚨',
  custom: '🖌️',
};

export enum MessageType {
  TEXT = 'text',
  MEDIA = 'media',
  FORWARD = 'forward',
  ISSUE = 'issue',
  ORDER = 'order',
  PRICE_LIST = 'priceList',
  INVOICE_LIST = 'invoiceList',
  SCHEME_LIST = 'schemeList',
  PAYMENT = 'payment',
  INVOICE = 'invoice',
  REQUIREMENT = 'requirement',
  CUSTOMER_NOT_FOUND = 'customerNotFound',
  WHATSAPP_TEMPLATE = 'waCustomTemplate',
  ZOEY_ORDER_REPORT = 'orderReport',
  ZOEY_INVOICE_REPORT = 'invoiceReport',
  LEDGER = 'ledger',
  CAMPAIGN = 'campaign',
  CHANNEL_UPDATE = 'CU',
  INTERACTIVE = 'interactive',
  DISPATCH = 'dispatch',
  TYPEBOT = 'typeBot',
  DISPACH_NOTE = 'dispatchList',
  ORDER_RECEIPT = 'orderReceipt',
  PAYMENT_RECEIPT = 'paymentReceipt',
  SURVEY_FORM = 'survey-form',
}

export enum ConversationSendMessageDropdown {
  SEND_TO_CUSTOMER = 'sendToCustomer',
  INTERNAL_NOTES = 'internalNotes',
}
