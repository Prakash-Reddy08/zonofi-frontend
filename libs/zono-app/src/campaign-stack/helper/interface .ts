export enum TemplateComponentTypeEnum {
  header = 'HEADER',
  body = 'BODY',
  carousel = 'CAROUSEL',
  buttons = 'BUTTONS',
}

export enum TemplateTypeEnum {
  ALL = 'All',
  ONE_FORM = 'One Form',
  CAROUSAL = 'Carousal',
}

export const highlightedMessageOptions = [
  {
    id: 0,
    value: 'custom_message',
    label: 'Custom Message',
  },
  {
    id: 1,
    value: 'customer_contact_name',
    label: 'Customer Contact Name',
  },
  {
    id: 2,
    value: 'customer_firm_name',
    label: 'Customer Firm Name',
  },
  {
    id: 3,
    value: 'seller_firm_name',
    label: 'Seller Firm Name',
  },
  {
    id: 4,
    value: 'seller_waba_number',
    label: 'Seller Waba Number',
  },
  {
    id: 5,
    value: 'campaign_name',
    label: 'Campaign Name',
  },
  {
    id: 6,
    value: 'seller_waba_number_wa.me_link',
    label: 'Seller Waba Number Wa.me Link',
  },
];
