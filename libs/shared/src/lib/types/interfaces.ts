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

export interface RBACConfig {
  roles: Roles;
}
export interface Roles {
  CFA: CFA;
}
export interface CFA {
  name: string;
  id: string;
  modules?: ModulesEntity[] | null;
}
export interface ModulesEntity {
  name: string;
  screens?: ScreensEntity[] | null;
}
export interface ScreensEntity {
  name: string;
  path: string;
  id: string;
  entity?: EntityEntity[] | null;
}
export interface EntityEntity {
  name: string;
  id?: string | null;
  actions?: string[] | null;
}

export interface LinkingConfig {
  prefixes: string[] | null;
  config: Config;
  getStateFromPath?: (path: any, config: any) => any;
}
export interface Config {
  screens: Screens;
}
export interface Screens {
  AuthStack: AuthStack;
  TeamInviteSuccess: string;
  App: App;
  CreateWorkspace: CreateWorkspace;
  OnBoarding: OnBoarding;
}
export interface AuthStack {
  screens: Screens1;
}
export interface Screens1 {
  Login: ScreenPath;
  TermsAndConditions: ScreenPath;
}
export interface ScreenPath {
  path: string;
}
export interface App {
  path: string;
  screens: Screens2;
}
export interface Screens2 {
  home?: string;
  channels?: ScreenPath;
  details?: ScreenPath;
  principal?: Principal;
  sales?: Sales;
  app?: ScreenPath;
  orderApp?: ScreenPath;
  claimApp?: ScreenPath;
  reports?: string;
  help?: string;
  invoices?: string;
  ledger?: string;
  threads?: ScreenPath;
  threadDetails?: ScreenPath;
  chequeBookPartyList?: ScreenPath;
  payments?: Payments;
  chequeBookDetails?: ScreenPath;
  addchannel?: ScreenPath;
  teaminvites?: Teaminvites;
  loginOnBehalf?: ScreenPath;
  communication?: ScreenPath;
  invites?: Invites;
  hierarchy?: Hierarchy;
  settings?: Settings;
  imports?: ScreenPath;
  batchlog?: ScreenPath;
  NotFound?: string;
}
export interface Principal {
  path: string;
  screens: Screens3;
}
export interface Screens3 {
  selectPrincipal: ScreenPath;
  order: ScreenPath;
  schemes: ScreenPath;
  emptyOrder: ScreenPath;
  orders: ScreenPath;
  claims: ScreenPath;
  checkBook: ScreenPath;
  ledger: Ledger;
  products: ScreenPath;
}
export interface Ledger {
  path: string;
  screens: Screens4;
}
export interface Screens4 {
  details: ScreenPath;
}
export interface Sales {
  path: string;
  screens: Screens5;
}
export interface Screens5 {
  orders: ScreenPath;
  products: ScreenPath;
  invoices: ScreenPath;
  ledger: Ledger;
  customers: ScreenPath;
  schemes: ScreenPath;
  createScheme: ScreenPath;
  settings: Settings1;
}
export interface Settings1 {
  path: string;
  screens: Screens6;
}
export interface Screens6 {
  cfa: ScreenPath;
}
export interface Payments {
  path: string;
  screens: Screens7;
}
export interface Screens7 {
  ekyc: Ekyc;
  transactions: ScreenPath;
  records: ScreenPath;
  details: ScreenPath;
  getStarted: ScreenPath;
  invoices: Invoices;
  invoiceHelp: ScreenPath;
  dashboard: ScreenPath;
  daybook: Daybook;
  customers: Customers;
  settlements: ScreenPath;
  receivingPayments: ScreenPath;
  recordReceivingPayments: ScreenPath;
  receivingPaymentsDetails: ScreenPath;
}
export interface Ekyc {
  path: string;
  screens: Screens8;
}
export interface Screens8 {
  ekycDetails: ScreenPath;
}
export interface Invoices {
  path: string;
  screens: Screens9;
}
export interface Screens9 {
  all: ScreenPath;
  overDue: ScreenPath;
  paid: ScreenPath;
  unPaid: ScreenPath;
  details: ScreenPath;
}
export interface Daybook {
  path: string;
  screens: Screens10;
}
export interface Screens10 {
  details: ScreenPath;
  collection: ScreenPath;
  teamCollection: ScreenPath;
  dueByCustomerReport: ScreenPath;
  dueByRoute: ScreenPath;
  collectionSummary: ScreenPath;
  due: ScreenPath;
  deposited: ScreenPath;
  teamMemberOutstandingSummary: ScreenPath;
  customerLedgerSummary: ScreenPath;
  outstandingByRoute: ScreenPath;
  outstandingByTeamMember: ScreenPath;
}
export interface Customers {
  path: string;
  screens: Screens11;
}
export interface Screens11 {
  list: ScreenPath;
  profile: ScreenPath;
  ledger: ScreenPath;
  invoice: ScreenPath;
  transaction: ScreenPath;
  accountDetails: ScreenPath;
}
export interface Teaminvites {
  path: string;
  screens: Screens12;
}
export interface Screens12 {
  sentTeamInvitesList: ScreenPath;
}
export interface Invites {
  path: string;
  screens: Screens13;
}
export interface Screens13 {
  customers: ScreenPath;
  addcustomers: ScreenPath;
  helpCustomer: ScreenPath;
  addcustomergroups: ScreenPath;
  filtercustomergroups: ScreenPath;
  selectionhiearachy: ScreenPath;
}
export interface Hierarchy {
  path: string;
  screens: Screens14;
}
export interface Screens14 {
  create: ScreenPath;
  segmentation: ScreenPath;
  creategroups: ScreenPath;
  group: ScreenPath;
  list: ScreenPath;
}
export interface Settings {
  path: string;
  screens: Screens15;
}
export interface Screens15 {
  payment: ScreenPath;
}
export interface CreateWorkspace {
  path: string;
  screens: Screens16;
}
export interface Screens16 {
  Form: ScreenPath;
  Location: ScreenPath;
  FirmDetails: ScreenPath;
  WorkspaceSuccess: ScreenPath;
}
export interface OnBoarding {
  path: string;
  screens: Screens17;
}
export interface Screens17 {
  OnBoarding: ScreenPath;
  CreateFirm: ScreenPath;
  OTPForm: ScreenPath;
  SuccessScreen: ScreenPath;
  TermsAndConditions: ScreenPath;
}
