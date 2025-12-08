export type UserType = 'customer' | 'member' | 'sales' | 'cfa' | 'guest';

export interface SelectedCustomer {
  id: string;
  name: string;
  phone: string;
}
