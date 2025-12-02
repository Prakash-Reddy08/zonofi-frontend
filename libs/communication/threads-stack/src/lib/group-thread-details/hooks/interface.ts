export type UserType = 'customer' | 'member' | 'sales' | 'cfa';

export interface SelectedCustomer {
  id: string;
  name: string;
  phone: string;
}
