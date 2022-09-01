export interface UserPreference {
  id?: UserPreferenceEnum;
  startDate: string;
  endDate: string;
  type: string;
}

export enum UserPreferenceEnum {
  INVOICE = 'invoiceFilters',
  PAYMENT = 'paymentFilters',
  DAYBOOK = 'daybookFilters',
  HOME = 'homeFilters',
}
