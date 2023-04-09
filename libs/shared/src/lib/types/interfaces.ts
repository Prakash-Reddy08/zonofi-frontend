import { InputKeyboardType } from './enum';
import { ValidationRule } from '../helpers/function-types';

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export interface SharedContext {
  route: string;
  orderId: number;
}

export interface Font {
  fontFamily: string;
  fontWeight:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
}

export interface PaymentErrorBottomSheetModalRef {
  showBottomSheetModal: () => void;
}

export interface FormValue {
  value?: any;
  key: string;
  isValid?: boolean;
}

export interface Inputs {
  title?: string;
  validationRules?: ValidationRule[];
  initialValue?: string;
  mask?: string;
  maskType?: string;
  label: string;
  mode?: string;
  key?: string;
  placeholder?: string;
  errorStrings?: string[];
  inputKeyBoardType?: InputKeyboardType;
  prefixText?: string;
  outlineColor?: string;
  maxLength?: number;
  disabled?: boolean;
  autoCapitalized?: boolean;
  pasteDisabled?: boolean;
  backgroundColor?: string;
  cursorHidden?: boolean;
}

export interface ShimmerTextRefObject {
  show: () => void;
  hide: () => void;
}

export interface ShimmerRefObject {
  show: () => void;
  hide: () => void;
}
export interface CalendarCarouselObject {
  date: string;
  day: string;
}

export interface CollectionListItem {
  amount: string;
  name: string;
  lastPaidDate: string;
  dueDate: string;
}

export interface RoutesListItem {
  address: string;
  id: string;
}
export interface UnpaidItemInvoice {
  id: string;
  amount: number;
  invoiceNumber: string;
  date: string;
  days: string;
}

export interface DropDownOptions {
  mainText: string;
  subText?: string;
  icon?: React.ReactChild;
  id: string;
}

export interface AppTheme {
  dark: Theme;
  light: Theme;
}

export interface Theme {
  primary: string;
  secondary: string;
  text: {
    primary: string;
    secondary: string;
  };
  background: {
    primary: string;
    secondary: string;
    teritiary: string;
    quaternary: string;
  };
  icon: {
    primary: string;
    secondary: string;
    teritiary: string;
    teritiary20: string;
  };
  highlight: {
    primary: string;
    secondary: string;
  };
  card: {
    primary: string;
    secondary: string;
    teritiary: string;
    quaternary: string;
  };
  sideBar: {
    primary: string;
    secondary: string;
  };
  linearGradient: {
    primary: string;
    secondary: string;
  };
  header: {
    primary: string;
  };
  fontConfig: {
    bold: {
      fontFamily: string;
      fontWeight: string;
    };
    semiBold: {
      fontFamily: string;
      fontWeight: string;
    };
    regular: {
      fontFamily: string;
      fontWeight: string;
    };
    medium: {
      fontFamily: string;
      fontWeight: string;
    };
    light: {
      fontFamily: string;
      fontWeight: string;
    };
    italic: {
      fontFamily: string;
      fontWeight: string;
    };
    boldItalic: {
      fontFamily: string;
      fontWeight: string;
    };
    semiBoldItalic: {
      fontFamily: string;
      fontWeight: string;
    };
    condensedRegular: {
      fontFamily: string;
      fontWeight: string;
    };
    condensedSemiBold: {
      fontFamily: string;
      fontWeight: string;
    };
  };
}
