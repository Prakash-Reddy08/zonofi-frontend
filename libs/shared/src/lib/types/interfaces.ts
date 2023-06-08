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

export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size: number;
}

export interface AppTheme {
  dark: Theme;
  light: Theme;
}
export enum CurrentTheme {
  light = 'light',
  dark = 'dark',
}

export interface Theme {
  primary: string;
  secondary: string;
  linearGradient: {
    primary: string;
    secondary: string;
  };
  text: {
    primary: string;
    secondary: string;
  };
  dropDown: {
    background: string;
    primary: string;
  };
  principalCard: {
    background: string;
    default: string;
    success: string;
    danger: string;
    heading: string;
    divider: string;
  };
  sideBar: {
    background: string;
    foreground: string;
  };
  feed: {
    background: string;
    heading: string;
    highlight: string;
    icon: string;
    itemBackground: string;
    iconBackground: string;
  };
  graphs: {
    background: string;
    header: string;
    border: string;
    stroke: string;
    legend: string;
    footer: string;
  };
  highlight: {
    primary: string;
    secondary: string;
    teritiary: string;
    divider: {
      primary: string;
    };
    underline: string;
    text: string;
  };
  datepicker: {
    background: string;
    text: string;
  };
  principalHeader: {
    background: string;
    header: string;
    foreground: string;
    border: string;
  };
  table: {
    firstRow: string;
    secondRow: string;
    linearGradient: {
      primary: string;
      secondary: string;
    };
    card: string;
    tag: string;
    highlight: string;
    foreground: {
      primary: string;
      secondary: string;
    };
    underline: string;
  };
  header: {
    primary: string;
    secondary: string;
  };
  status: {
    success: string;
    danger: string;
    default: string;
    neutral: string;
    accent: string;
    background: {
      success: string;
      danger: string;
      default: string;
      neutral: string;
      accent: string;
    };
  };
  drawer: {
    background: string;
    header: string;
    border: string;
    foreground: string;
    expandedId: {
      primary: string;
      secondary: string;
    };
    tab: string;
  };
  tag: string;
  calendar: {
    background: string;
    border: string;
  };
  filter: {
    background: string;
    text: string;
    foreground: string;
    highlight: string;
    input: string;
    border: string;
    header: string;
    divider: string;
    tick: string;
  };
  columnFilter: {
    background: string;
    text: string;
  };
  principalSelection: {
    header: string;
    border: string;
    background: string;
    divider: string;
    footer: string;
    foreground: string;
    tag: string;
    text: string;
  };
  communication: {
    background: string;
    foreground: string;
    border: string;
    primaryButton: { text: string; background: string };
    sideListBackground: string;
    underline: string;
    accordionIcon: string;
    containerBg: string;
    myChatBubbleBg: string;
    userChatBubbleBg: string;
    sendIcon: string
  };
  teamList:{
    icon:string,
    button:{primary:string,secondary:string,background:string},
    text:string,
    backGround:{primary:string,secondary:string,bg03:string},
  },
  listItems: {
    listItemColor1: string,
    listItemColor2: string,
    listItemColor3: string,
    listItemColor4: string,
    listItemColor5: string,
    listItemColor6: string,
    listItemColor7: string,
    listItemColor8: string,
    listItemColor9: string,
    listItemColor10: string,
    listItemColor11: string,
  }
  addToCart: {
    input: string;
    backGround: string;
  };
  gradientButton: object;
  button: {
    primary: string;
  };
  gradientFilter: object;
  menu: {
    background: string;
  };
  enableEdit: boolean;
  opacity: {
    primary: string;
  };
  opacity1: {
    primary: string;
  };
  dateRangePicker: {
    backdrop: string;
    background: string;
    heading: string;
  };
  details: { header: string; subheader: string };
  horizontalLine: {
    primary: string;
  };
  active: {
    primary: string;
  };
  input: {
    border: string;
    placeHolder: string;
    label: string;
  };

  // background: {
  //   primary: string;
  //   secondary: string;
  //   teritiary: string;
  //   quaternary: string;
  // };
  // icon: {
  //   primary: string;
  //   secondary: string;
  //   teritiary: string;
  //   teritiary20: string;
  // };
  // card: {
  //   primary: string;
  //   secondary: string;
  //   teritiary: string;
  //   quaternary: string;
  // };
  // sideBar: {
  //   primary: string;
  //   secondary: string;
  // };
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
    firaSansRegular: {
      fontFamily: string;
      fontWeight: string;
    };
  };
}
