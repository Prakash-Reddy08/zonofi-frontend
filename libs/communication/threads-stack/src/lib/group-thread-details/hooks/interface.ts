export type UserType =
  | 'customer'
  | 'member'
  | 'sales'
  | 'cfa'
  | 'guest'
  | 'contact';

export interface SelectedCustomer {
  id: string;
  name: string;
  phone: string;
}
