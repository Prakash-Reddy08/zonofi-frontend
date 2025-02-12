import { SharedValue } from 'react-native-reanimated';
import { PagerViewProps } from 'react-native-pager-view';
import {
  BooleanFilterKeys,
  ChannelCustomer,
  ChannelTeamMember,
  CumulativeProduct,
  InviteDetails,
  ListFilterKeys,
  POLineData,
  POLines,
  Principal,
  SectionFilterKeys,
  TreeFilterKeys,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { StyleProp, TextStyle } from 'react-native';
import { RangeChange } from 'react-native-paper-dates/lib/typescript/Date/Calendar';
import { ValidationResult } from '@zonofi/common';
import { UploadActionType } from './enum';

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
  eventType?: TrackEventType;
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
  showSearchModal: () => void;
  onDeletePoFile: (id: string) => void;
  deletePoFileLineIdsInThePoFile: <T>(data: T[], poFileId: string) => void;
  showCheckOutModal: () => void;
  showOrderLineDetailModal: (data: POLines) => void;
  showAddDiscountModal: (data: POLineData) => void;
}

export interface ScreenHeaderModalGroupRefObject {
  showSearchModal: () => void;
  showFilterModal: () => void;
  showDownloadModal: () => void;
  showAppliedFilterModal: (filter: FilterSelectionItemOptions) => void;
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

export interface MoreOptionToolTipItem {
  icon: JSX.Element;
  text: string;
  extraText?: string;
  extraTextStyle?: StyleProp<TextStyle>;
  eventType?: TrackEventType;
  onPress: () => void;
}

export interface ForwardedModalMethods {
  open: () => void;
  close: () => void;
}
export interface DateRangeInString {
  startDate: string;
  endDate: string;
}

export interface DateRangeInDate {
  startDate: Date;
  endDate: Date;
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
export interface OrderDetailsEditModalGroupRefObject {
  showDownloadModal: () => void;
  showStatusHistory: () => void;
  showReorderModal: () => void;
  showAddProductModal: () => void;
  showDiscountModal: () => void;
  showOrderLineDetailModal: () => void;
  showOrderSummaryModal: () => void;
  showOrderTagModal: () => void;
  showCancelOrderModal: () => void;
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

export interface ConversationModalRef {
  openWarningModal: () => void;
  onForwardMessage: () => void;
  onCreateOrder: () => void;
  onZoomImage: (url: string) => void;
  onCreateIssue: () => void;
  onUploadAction: (type: UploadActionType) => void;
  onDownloadInvoice: () => void;
  onCheckInOrOut: () => void;
  onCollectPayment: () => void;
}

export interface ThreadScreenModalRef {
  onShowFeedsModal: () => void;
  onShowFilterModal: () => void;
  onOpenAddCustomerModal: () => void;
}
export interface ThreadDetailsModalRef {
  customerMemberModal: () => void;
  addmemberModalModal: () => void;
  customerMemberModalClose: () => void;
  addmemberModalModalClose: () => void;
}

export interface HomeModalGroupRef {
  showTeamInviteModal: () => void;
  showClockinModal: () => void;
  showDatePickerModal: (val: boolean) => void;
}

export interface RouteDataType {
  channelId: string;
  sellerWorkspaceId: string;
  channelRole: string;
  userId: string;
  workSpaceId: string;
  customerSelected?: ChannelCustomer;
  memberSelected?: ChannelTeamMember;
}
export interface OrderChartData {
  isLoading: boolean;
  isError: boolean;
  data: {
    order_date_range: string;
    cfaOrderCount: number;
    customerOrderCount: number;
    salesmenOrdersCount: number;
  }[];
}

export interface InvoiceChartData {
  isLoading: boolean;
  isError: boolean;
  invoicesRaised: number;
  data: {
    invoice_date_range: string;
    invoicesRaised: number;
  }[];
}
export interface PaymentsChartData {
  isLoading: boolean;
  isError: boolean;
  paymentsMade: number;
  data: {
    payments_date_range: string;
    paymentsMade: number;
  }[];
}
export interface UploadFile {
  id?: string;
  type: string;
  path: string;
  size?: number;
  name?: string;
  isNew?: boolean;
  isArchive?: boolean;
  file?: Blob;
}

export interface Tags {
  id: number;
  name: string;
}

export type PaymentMode = 'Cash' | 'Cheque' | 'UPI';

export interface MediaFile {
  path: string;
  type: string;
  name?: string;
}

export interface IDivisionCFA {
  cfaCode?: string;
  divisionCode?: string;
  isActive?: boolean;
  packSize?: number;
  minOrderQty?: number;
}

export interface FunnelMetrics {
  name: string;
  number: number;
  // icon: JSX.Element;
  islast?: boolean;
}

export interface CampaignFunnelDataState {
  customerCount: number;
  funnelMetrics: FunnelMetrics[];
}

export interface AddProductGroupModalRef {
  onOpenAddProductModal: () => void;
  onOpenCategoryModal: () => void;
  onOpenCfaSelectionModal: () => void;
  onOpenDivisionSelectModal: () => void;
  onOpenImageActionModal: () => void;
  onOpenCropImageModal: () => void;
}

export interface ChipItem {
  id: string;
  value: string;
  icon?: JSX.Element;
  eventType?: TrackEventType;
  selected: boolean;
  isParent?: boolean;
}

export interface CampaignDetailsDataState {
  campaignName: string;
  publishedDate: string;
  createdDate: string;
  customerCount: number;
  productCount: number;
  type: string;
}

export interface CTWADetailData {
  campaignAdID: string | null;
  postId: string | null;
  startDate: string;
  endDate: string;
  customersCount?: number;
  productsCount?: number;
}

export type CampaignaCustomerStatus =
  | 'Sent'
  | 'Failed'
  | 'Sending'
  | 'Impression'
  | 'Engaged'
  | 'Ordered';

export type FilterSelectionItemOptions =
  | BooleanFilterKeys
  | ListFilterKeys
  | SectionFilterKeys
  | TreeFilterKeys
  | 'Sort'
  | 'Date Range';

export interface DaybookScreenModalRef {
  onShowSearchModal: () => void;
  onShowFilterModal: () => void;
  openAppliedFilter: (filter: FilterSelectionItemOptions) => void;
}

export type DaybookRoutes = 'orders' | 'invoices' | 'payments' | 'checkins';

export interface SmartFilterRef {
  openFilterModal: () => void;
  setFilterPage: (page: FilterSelectionItemOptions) => void;
}

export interface ProductsModalRef {
  showSearchModal: () => void;
  showFilterModal: () => void;
  showImageSearchModal: () => void;
  openAppliedFilter: (filter: FilterSelectionItemOptions) => void;
}

export enum TemplateTypeEnum {
  ALL = 'All',
  ONE_FORM = 'One Frame',
  CAROUSAL = 'Carousel',
}

export interface UploadDispatchGroupModalRef {
  onOpenSelectInput: (type: 'order' | 'invoice') => void;
}

export interface UploadDispatchFrom {
  dispatchDate: Date | undefined;
  dispatchDocNumber: string;
  numOfBoxes: string;
  totalWeightINKg: string;
  transporterName: string;
  vehicleNumber: string;
  driverName: string;
  type: string;
  driverPhone: string;
  destinationCity: string;
  destinationZipCode: string;
  destinationAddress: string;
  termsOfDelivery: string;
  orderIds: string[];
  invoiceIds: string[];
  updateCustomerMaster: boolean;
}

export interface ProductStockGroupModalRef {
  onOpenCofirm: () => void;
}
