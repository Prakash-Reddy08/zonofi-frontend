import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { SharedValue } from 'react-native-reanimated';
import {
  BooleanFilterKeys,
  ChannelCustomer,
  ChannelTeamMember,
  ListFilterKeys,
  POLineData,
  POLines,
  SectionFilterKeys,
  TreeFilterKeys,
  TrackEventType,
  Invoice,
  TemplateComponent,
} from '@zonofi/seller-rtk-store';
import { InputKeyboardType, PaymentModeType, UploadActionType } from './enum';
import { ValidationRule } from '@zonofi/common';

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

type Layout = {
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

export type NavigationState<T extends Route> = {
  index: number;
  routes: T[];
};

export interface TabBarRefObject {
  onTabScroll: (index: number) => void;
}

export interface CartScreenModalGroupRefObject {
  onDeletePress: (data: POLineData[]) => void;
  showSearchModal: () => void;
  onDeletePoFile: (id: string) => void;
  deletePoFileLineIdsInThePoFile: <T>(data: T[], poFileId: string) => void;
  showCheckOutModal: () => void;
  showOrderLineDetailModal: (data: POLines) => void;
  showAddDiscountModal: (data: POLineData) => void;
  showRemapModal: (data: POLineData) => void;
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

export interface MoreOptionToolTipItem {
  icon: JSX.Element;
  text: string;
  extraText?: string;
  extraTextStyle?: StyleProp<TextStyle>;
  viewStyle?: StyleProp<ViewStyle>;
  eventType?: TrackEventType;
  onPress: () => void;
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

export interface OrderDetailsEditModalGroupRefObject {
  showDownloadModal: () => void;
  showStatusHistory: () => void;
  showReorderModal: () => void;
  showAddProductModal: () => void;
  showDiscountModal: () => void;
  showOrderSummaryModal: () => void;
  showOrderTagModal: () => void;
  showCancelOrderModal: () => void;
}

export interface ConversationModalRef {
  openWarningModal: () => void;
  onForwardMessage: () => void;
  onCreateOrder: () => void;
  onZoomImage: (url: string) => void;
  onCreateIssue: () => void;
  onUploadAction: (type: UploadActionType) => void;
  onDownloadInvoice: () => void;
  onCheckInOrOut: (onBackPress?: boolean, isDirect?: boolean) => void;
  onModifyTags: () => void;
  onViewContact: () => void;
  onCustomerSelection: () => void;
}

export interface AssignSegmentsOrRoutesModalRef {
  onShowSegmentsOrRoutesModal: () => void;
}

export interface ThreadScreenModalRef {
  onShowFilterModal: () => void;
  onOpenActiveCheckInModal: () => void;
  onCustomerSuccessModal: (val: {
    name: string;
    address?: string;
    routeName?: string;
  }) => void;
  onChangeStatusModal: (val: {
    id: string;
    name: string;
    status: string;
  }) => void;
  onAssignMembersModal: (val: { id: string; name: string }) => void;
  onConversationFilterPress: () => void;
  openAppliedFilter: (filter: FilterSelectionItemOptions) => void;
}

export interface ThreadDetailsModalRef {
  customerMemberModal: () => void;
  addmemberModalModal: () => void;
  customerMemberModalClose: () => void;
  addmemberModalModalClose: () => void;
}

export interface HomeModalGroupRef {
  showTeamInviteModal: () => void;
  showClockinModal: (txt?: string) => void;
  showDatePickerModal: (val: boolean) => void;
  showActiveCheckinModal: () => void;
  showWorkspaceModal: () => void;
  closeWorkspaceModal: () => void;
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
  data: {
    order_date_range: string;
    cfaOrderCount: number;
    customerOrderCount: number;
    salesmenOrdersCount: number;
  }[];
}

export interface InvoiceChartData {
  invoicesRaised: number;
  data: {
    invoice_date_range: string;
    invoicesRaised: number;
  }[];
}
export interface PaymentsChartData {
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

export interface MediaFile {
  path: string;
  type: string;
  name?: string;
}

export interface FunnelMetrics {
  name: string;
  number: number;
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
  onActivityDownload: () => void;
}

export type DaybookRoutes =
  | 'orders'
  | 'invoices'
  | 'payments'
  | 'checkins'
  | 'dispatch';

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

export interface UploadDispatchError {
  dispatchDocNumber: string;
  dispatchDate: string;
  numOfBoxes: string;
  totalWeightINKg: string;
}

export interface CollectMediaItem {
  id: number;
  path: string;
  name: string;
  mime: string;
  date?: string;
  time?: string;
}

export interface CollectPaymentModalRef {
  uploadFilesModal: () => void;
  closeUploadModal: () => void;
  filesThreeDotModal: () => void;
  closeThreeDotModal: () => void;
  deleteActionModal: () => void;
  closeDeleteActionModal: () => void;
  viewImageModal: (item: CollectMediaItem) => void;
  viewSuccessModal: (type?: string) => void;
  viewPendingInvoicesModal: () => void;
  closePendingInvoicesModal: () => void;
}

export type PaymentDetailValue = string | number | undefined;
export type PaymentDetailsState = Record<string, PaymentDetailValue>;

export interface MediaState {
  files: CollectMediaItem[];
  error: string;
}

export interface MediaFileState {
  selectedFile: CollectMediaItem | null;
  isParse: boolean;
  isParsingLoader: boolean;
  isMenuSelection: boolean;
  parseId?: string;
}

export interface PaymentFieldState {
  key: string;
  label: string;
  type?: string;
  prefix?: string;
  keyboardType?: InputKeyboardType;
  value?: string;
  required?: boolean;
  validateInput?: ValidationRule;
}

export interface PaymentDataState {
  selectedPaymentMode: PaymentModeType | null;
  paymentType: string;
  uploadPaymentLoader: boolean;
}

export interface MappedPaymentDetailsState {
  mappedPaymentDetails: PaymentFieldState[];
  paymentMediaFiles: CollectMediaItem[];
  mappedPaymentInvoice: Invoice[];
}

export type CampaignTabActions = 'search' | 'filter' | 'download';

export interface CampaignAnalyticsState {
  funnelData: CampaignFunnelDataState | null;
  campaignPublishedData: CampaignPublishedData | null;
  campaignInfoData: CampaignInfoData | null;
  schedulePeriod: SchedulePeriod | null;
}

export interface CampaignPublishedData {
  mediafile: MediaFile;
  campaignData: CampaignData;
  template: TemplateComponent[];
}

export interface CampaignData {
  campaignName: string;
  publishedDate: string;
  productCount: number;
  customerCount: number;
}

export interface CampaignInfoData {
  audienceType: string;
  assignTo: string;
  publishedDate: string;
  updatedDate: string;
}

export interface SchedulePeriod {
  startDate: string;
  endDate: string;
}

export interface CampaignCustomerWithStat {
  id: string;
  customerInfo: {
    name: string;
    firmName: string;
    code: string;
  };
  stats: {
    key: string;
    value: boolean;
  }[];
}

export interface MessageTypeData {
  key: string;
  icon: React.ReactNode;
  title: string;
}

export interface ConversationDetailsModalRef {
  onAssignMembersModal: () => void;
  onConversationInfoModal: () => void;
  onAddTagsModal: () => void;
  closeAddTagsModal: () => void;
}
