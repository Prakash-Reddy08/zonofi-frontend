import { SharedValue } from 'react-native-reanimated';
import {
  ArithmeticOperatorInputOptions,
  ListInputItemOptions,
  Operator,
  StringInputItemOptions,
} from './enum';
import { PagerViewProps } from 'react-native-pager-view';
import {
  CumulativePrincipal,
  CumulativeProduct,
  InviteDetails,
  POLineData,
  Principal,
} from '@zonofi/seller-rtk-store';
import { NativeMethods } from 'react-native';
import { RangeChange } from 'react-native-paper-dates/lib/typescript/Date/Calendar';

export type ListInputItem = {
  [key in ListInputItemOptions]: InputItem[];
};
export interface ListSearchInputItem {
  listInputItem: ListInputItem | object;
  searchTerm: string;
}

export type StringInputItem = {
  [key in StringInputItemOptions]: string;
};
export type ArithmeticOperatorInputItem = {
  [key in ArithmeticOperatorInputOptions]: ArithmeticOperator;
};

export type BooleanInputItem = {
  [key: string]: boolean;
};

export type CalendarInputItem = {
  [key: string]: string;
};

export interface InputItem {
  id: string | number;
  value: string;
  selected: boolean;
  icon?: string;
  parentId?: string | number;
  eitherOr?: boolean;
}
export interface ArithmeticOperator {
  operator: Operator;
  value: number;
}

export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem | object;
  booleanInputItem: BooleanInputItem | object;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | object;
  calendarInputItem?: StringInputItem | object;
}

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export interface AnimatedTextInputRef {
  getTextValue: () => string;
  onBlur: () => void;
  onFocus: () => void;
  onClear: () => void;
}

export interface ScrollCarouselRef {
  scrollToIndex: (index: number) => void;
  getCurrentScrollIndex: () => number;
}

export type Layout = {
  width: number;
  height: number;
};

export type SceneRendererProps = {
  layout: Layout;
  position: SharedValue<number>;
  jumpTo: (key: string) => void;
};

export type Route = {
  key: string;
  icon?: string;
  title: string;
  accessible?: boolean;
  accessibilityLabel?: string;
  testID?: string;
};

export type Listener = (value: number) => void;

export type EventEmitterProps = {
  addEnterListener: (listener: Listener) => () => void;
};

export type NavigationState<T extends Route> = {
  index: number;
  routes: T[];
};
export type PagerProps = Omit<
  PagerViewProps,
  | 'initialPage'
  | 'scrollEnabled'
  | 'onPageScroll'
  | 'onPageSelected'
  | 'onPageScrollStateChanged'
  | 'keyboardDismissMode'
  | 'children'
> & {
  keyboardDismissMode?: 'none' | 'on-drag' | 'auto';
  swipeEnabled?: boolean;
  animationEnabled?: boolean;
  onSwipeStart?: () => void;
  onSwipeEnd?: () => void;
};

export interface TabBarRefObject {
  getXCoordinates: () => number[];
  onTabTriggerAction: (index: number) => void;
}

export interface CartScreenModalGroupRefObject {
  onDeletePress: (data: POLineData[]) => void;
  showOrderDetailsCheckOutModal: () => void;
  showSearchModal: () => void;
  onDeletePoFile: (id: string) => void;
  deletePoFileLineIdsInThePoFile: <T>(data: T[], poFileId: string) => void;
  showCheckOutModal: () => void;
}

export interface ScreenHeaderModalGroupRefObject {
  showSearchModal?: () => void;
  showFilterModal?: () => void;
  showDownloadModal?: () => void;
}

export interface AuthErrorState {
  errorMessage: string;
  disabled?: boolean;
  locked?: {
    timeLeft: number;
    uom: string;
  };
  resendCode?: boolean;
  showErrorModal?: boolean;
}

export interface AuthState {
  channel: 'mobile' | 'email';
  firstVerified: boolean;
  inputValue: string;
  otp: string;
  channelNotAvailable: 'mobile' | 'email' | 'none';
}

export interface InviteModalDetails {
  id: string;
  profilePic: string;
  spaceName: string;
  customerCode: string;
  gstNumber: string;
  firmName: string;
  mobileNumber: string;
  emailId: string;
  numberVerified: boolean;
}

export interface PrincipalsModalListDetails {
  id: string;
  profilePic: string;
  spaceName: string;
  principalWorkspaceId?: string;
  inviteId: string;
  workspaceId?: string;
  customerDetails?: InviteDetails;
  mobileNumber?: string;
  emailId?: string;
  customerCode?: string;
  numberVerified?: boolean;
  type: string;
}

export interface Copilot {
  ref?: React.RefObject<NativeMethods>;
  onLayout?: () => void;
}

export interface ForwardedModalMethods {
  open: () => void;
  close: () => void;
}
export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface AuthErrorStateRefObject {
  errorState: AuthErrorState;
  onDismissError: () => void;
}

export interface OrderDetailsModalGroupRefObject {
  showSearchModal: () => void;
  showFilterModal: () => void;
  showDownloadModal: () => void;
  showStatusHistory: () => void;
  showReorderHistory: () => void;
}

export type CumulativeProductDetails = CumulativeProduct & Principal;

export interface DatePickerState {
  openDateRange: boolean;
  onDismiss: () => void;
  onConfirm: RangeChange;
  startDate: string;
  endDate: string;
  onOpenDatePicker: () => void;
}
