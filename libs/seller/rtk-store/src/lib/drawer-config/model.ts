export type DrawerInputTypes =
  | 'textInput'
  | 'dropdownInput'
  | 'dropdownSubInput'
  | 'checkboxDropdownInput'
  | 'multiDropdownInput'
  | 'datePicker'
  | 'dropDonwWithCustomOption'
  | 'priceListDropdown';

export interface DrawerInput {
  inputType: DrawerInputTypes;
  name: string;
  required: boolean;
  label: string;
  placeholder?: string;
  prefixType?: 'mobile' | 'currency';
  prefixValue?: string;
  inputValueType?:
    | 'integer'
    | 'email'
    | 'mobileNumber'
    | 'postalCode'
    | 'alphanumeric';
  customBlock?: boolean;
  subInputType?: string;
  maxLength?: number;
}

export interface DrawerBlock {
  inputs?: DrawerInput[];
  customBlock?: string;
}

export interface DrawerSection {
  sectionName: string;
  sectionId?: string;
  blocks?: DrawerBlock[];
  isCustomSection?: boolean;
}

export interface DrawerConfigValues {
  tabName: string;
  sections: DrawerSection[];
}

export type DrawerKey =
  | ProductDrawerKey
  | CustomerDrawerKey
  | CFADrawerKey
  | HeadDivisionDrawerKey
  | DivisionDrawerKey;

export type ProductDrawerKey = 'details' | 'inventory' | 'cfa';

export type DivisionDrawerKey = 'details';

export type CustomerDrawerKey = 'details' | 'address' | 'link';

export type CFADrawerKey = 'details';

export type HeadDivisionDrawerKey = 'details';

export type ChatActionViewVariant = 'search' | 'review';

export type ThreadCustomerKey = 'details';

export interface isOpenDrawerProps {
  open: boolean;
  type: 'edit' | 'details' | 'new';
  productName?: string;
}
export interface isOpenDrawerParentProps {
  open: boolean;
  productId: number;
}
