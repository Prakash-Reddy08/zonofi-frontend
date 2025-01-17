import { Permission } from '../sent-team-invites';

export enum AppName {
  SELLER = 'SELLER',
  FIELD_COLLECT = 'FIELD_COLLECT',
  ZONO_MONEY = 'ZONO_MONEY',
  ZONO_DIGITAL = 'zono-digital',
}

export enum DevicePlatform {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  WEB = 'WEB',
  APP = 'APP',
}

export interface User {
  newUser?: boolean;
  teamInviteId?: string;
  mobile: string;
  firstName: string;
  lastName: string;
  email?: string;
  id: string;
  role: string;
  profilePic?: string;
  contentType?: string;
  systemFirstName?: string;
  systemLastName?: string;
  city?: string;
  subtitle?: string;
  registeredOn?: string;
  address?: string;
  userType: string;
  token: string;
  refreshToken: string;
  isVerified: boolean;
  integrationToken: string;
  alertMessage?: string;
  attemptsLeft?: number;
  resendAttemptsLeft?: number;
  loginAttemptsLeftmessage?: string;
  lastLoginFailedAttempt?: string;
  uom?: string;
  message?: string;
  timeLeft?: number;
  isEmailVerified?: boolean;
  isPrincipal?: boolean;
  workspaceId?: string;
  workspaceRoles?: string[];
  inviteUserType?: string;
  customerCFADivisions?: ICfaDivision[];
  inviteDetails?: InviteDetails;
  inviteId?: string;
  temptoken?: string;
  isOtpValid?: boolean;
  authChannel?: string;
  mfaAuthChannel?: string;
  userProfile?: string;
  loggedInOnBehalfData: {
    isLoggedInOnBehalf: boolean;
    supportUserToken: string;
    supportUserRefereshToken: string;
    workspaceId: string;
  };
  cfaIDs?: string[];
}

interface InviteDetails {
  id: string;
  phone: string;
  phone2: string;
  inviteType: string;
  userType?: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteDetails: InviteDetaills;
}

interface InviteDetaills {
  id: string;
  distributorCode: string;
  stateId: string;
  state: { stateCode: string };
  email?: string;
}
export interface ICfaDivision {
  id: string;
  cfaDivisionCode: string;
  state: string;
  name: string;
  divisions: IDivision[];
}

export interface IDivision {
  id: string;
  code: string;
  name: string;
  headDivisionId: string;
}
export interface SendOTPRequest {
  mobile?: string;
  authChannel?: 'email' | 'mobile';
  email?: string;
  inviteId?: string;
}
export interface ResendOTPRequest {
  mobile?: string;
  authChannel?: 'email' | 'mobile';
  email?: string;
  inviteId?: string;
}

export interface VerifyOTPRequest {
  mobile?: string;
  authChannel?: 'email' | 'mobile';
  email?: string;
  otp: string;
  mfaStatus: boolean;
  fcmEnabled?: boolean;
}

export interface AddMFAChannelRequest {
  email: string;
  mobile: string;
}

export interface AddMFAChannelResponse {
  tempToken: string;
  resendOtpCount: number;
  lastResendAttempt: string;
  message: string;
  attemptsLeft: number;
  timeLeft: number;
  resendAttemptsLeft: number;
  uom: string;
  email: string;
  userId: string;
  phone: string;
  sendOtp: boolean;
  otp: number;
  status: string;
  communicationUp: boolean;
}

export interface UserPermissionsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: string;
  parentRoleId: string;
  permissions: userPermission[];
}
export interface UserPermissionsRequest {
  roleSlugs: string[];
}

export interface userPermission {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description?: string;
  code: string;
}

export interface ResendOTPResponse {
  resendOtpCount: number;
  lastResendAttempt: string;
  uom: string;
  sendOtp: boolean;
  communicationUp: boolean;
  message?: string;
  timeLeft?: number;
  status: string;
  attemptsLeft: number;
  resendAttemptsLeft: number;
  loginAttemptsLeftMessage: string;
  otp: number;
}

export interface SendOTPResponse {
  mfaStatus: boolean;
  channel: OTPResponseChannel;
  mobile: OTPResponseMobile;
  email: OTPResponseEmail;

  resendOtpCount?: number;
  lastResendAttempt?: string;
  uom?: string;
  sendOtp?: boolean;
  communicationUp?: boolean;
  message?: string;
  timeLeft?: number;
  status?: string;
  attemptsLeft?: number;
  resendAttemptsLeft?: number;
  loginAttemptsLeftMessage?: string;
  otp: number;
  temptoken: string;
}

export interface OTPResponseChannel {
  isEmailAvailable: boolean;
  isPhoneAvailable: boolean;
}

export interface OTPResponseMobile {
  resendOtpCount: number;
  lastResendAttempt: string;
  message: string;
  attemptsLeft: number;
  timeLeft: number;
  resendAttemptsLeft: number;
  uom: string;
  sendOtp: boolean;
  otp: number;
  status: string;
  communicationUp: boolean;
}

export interface OTPResponseEmail {
  resendOtpCount: number;
  lastResendAttempt: string;
  message: string;
  attemptsLeft: number;
  timeLeft: number;
  resendAttemptsLeft: number;
  uom: string;
  email?: string;
  userId?: string;
  sendOtp: boolean;
  otp: number;
  status: string;
  communicationUp: boolean;
  tempToken?: string;
}

export interface UserTokens {
  token: string;
  refreshToken: string;
  id?: string;
  workspaceId?: string;
  workspaceRoles?: string[];
  cfaIDs?: string[];
  inviteUserType?: string;
}

export interface FCMTokenRequest {
  appName: AppName;
  deviceId?: string;
  token: string;
  userId: string;
  sellerWorkspaceId?: string;
  devicePlatform: DevicePlatform;
}
export interface FCMTokenResponse {
  appName: string;
  deviceId: string;
  token: string;
  inviteId: string;
  workspaceId: string;
  devicePlatform: string;
  lastUpdatedTime: string;
  id: string;
  createdDate: string;
  updatedDate: string;
  statusCode: number;
  responseStatus: string;
}

export interface loginOnBehalfRequest {
  mobile?: string;
  workspaceId: string;
}

export interface UserSendOtpRequest {
  authChannel: string;
  mobile: string;
  userId: string;
  loginType?: string;
}

export interface UserSendOtpResponse {
  message: string;
  status: string;
  otp: string;
}

export enum APP_IDS {
  CLAIM_APP = 'CLMAPP01',
  LEDGERS_APP = 'LERAPP01',
  ORDERS_APP = 'ORDAPP01',
  PRODUCT_APP = 'PRODUCTAPP',
  SCHEME_APP = 'SCHEMEAPP',
}

export interface UserSubscriptionResponse {
  appId: APP_IDS;
  isAvailable: boolean;
  name: string;
}
export interface UserSubscriptionRequest {
  workspaceId: string;
  purpose?: string;
}

export interface SubscriptionRequest {
  workspaceId: string;
  appId: APP_IDS;
}
export interface SubscriptionResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  appId: string;
  channelName: any;
  configs: any;
}

export interface Role {
  id: string;
  title: string;
  slug: string;
  description: string;
  permissions: Permission[]; // Assuming permissions is an array of strings
}

export type EntityViewType = 'dataView' | 'dataCreate' | 'dataEdit';

export interface GetWorkspaceRolesResponse {
  roles: Role[];
}

interface Address {
  formatted: string;
  state: string;
  country: string;
  city: string;
  postcode: string;
}

interface Workspace {
  id: string;
  spaceName: string;
  code: string | null;
  location: [number, number] | null;
  address: Address | null;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: string | null;
  profilePic: string | null;
  timeZone: string;
  isBuyer: boolean;
  isSeller: boolean;
  defaultCurrencyCode: string;
  isoLanguageCode: string | null;
  isoCountryCode: string;
}

interface WorkspaceRole {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: string;
  isSeller: boolean;
  isBuyer: boolean;
  parentRoleId: string | null;
}

export interface WorkspaceRoleEntry {
  startDate: string;
  endDate: string;
  id?: string;
  cfaId: string | null;
  userType: string;
  workspace: Workspace;
  workspaceRole: WorkspaceRole;
}

export interface MappedWorskpaceForSupportResponse {
  id: string;
  firstName: string;
  lastName: string | null;
  email: string;
  mobile: string;
  role: string;
  profilePic?: string;
  workspaceRoles: WorkspaceRoleEntry[];
  statusCode?: number;
  responseStatus?: string;
}

export interface PrincipalUser {
  id: string;
  firstName: string;
  lastName: string;
  profilePic?: string;
  email: string;
  mobile: string;
  gst: string;
}

export interface WorkspaceAutRequest {
  workspaceId: string;
  purpose?: string;
}

export enum TrackEventType {
  LOG_IN = 'log_in',
  LOG_OUT = 'log_out',
  SESSION_START = 'session_start',
  SESSION_END = 'session_end',
  SEND_PRICE_ENQUIRY = 'price_enquiry',
  SEND_INVOICES = 'send_invoices',
  SEND_SCHEMES = 'send_schemes',
  SEND_PAYMENT_REQUEST = 'send_payment_request',
  WAPP_INVITE_SHARED = 'wa_invite_shared',
  WAPP_INVITE_CLICKED = 'wa_invite_clicked',
  SIGN_UP = 'user_register',
  CLICK_THREADS = 'click_threads',
  CUSTOMER_PROFILE_OPEN = 'customer_profile_open',
  CLICKS_CAMPAIGN = 'clicks_campaign',
  SELECTS_CAMPAIGN = 'selects_campaign',
  CLICKS_CREATE_ORDER = 'clicks_create_order',
  SELECTS_CHOOSE_FROM_DEVICE = 'selects_choose_from_device',
  SELECTS_TAKE_PHOTO = 'selects_take_photo',
  SELECTS_UPLOAD_CSV_FILE = 'selects_upload_csv_file',
  SELECTS_CATALOGUE_AND_ORDER = 'selects_catalogue_&_order',
  CLICKS_ON_CART = 'clicks_on_cart',
  CLICKS_DETAILS = 'clicks_details',
  CLICKS_ADD_MEMBER = 'clicks_add_member',
  SELECT_MEMBER_FROM_LIST = 'select_member_from_list',
  CLICK_ON_DAYBOOK = 'click_on_daybook',
  CLICK_ON_ORDERS = 'click_on_orders',
  CLICKS_ON_ORDER_DETAILS = 'clicks_on_order_details',
  CLICKS_ORDER_STATUS = 'clicks_order_status',
  CLICKS_DOWNLOAD = 'clicks_download',
  CLICKS_TAGS = 'clicks_tags',
  CLICKS_ON_ORDER_ACCEPT = 'clicks_on_order_accept',
  CLICKS_ON_ORDER_SUBMIT = 'clicks_on_order_submit',
  CLICK_ADD = 'click_Add',
  CLICK_CALENDAR = 'click_calendar',
  CLICK_CALENDAR_APPLY = 'click_calendar_apply',
  CLEAR_CALENDAR = 'clear_calendar',
  SEARCH = 'search',
  CLICK_INVOICE = 'click_invoice',
  CLICKS_ON_ORDER_CANCEL = 'clicks_on_order_cancel',
  CLICK_PAYMENTS = 'click_payments',
  CLICK_CHECKINS = 'click_checkins',
  SELECTS_PRODUCTS = 'selects_products',
  CLICK_PROMOTIONS = 'click_promotions',
}

export interface TrackEventRequest {
  eventType: TrackEventType;
}

interface workspace {
  id: string;
  spaceName: string;
  code: string;
  location: number[];
  address: any;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: any;
  profilePic: any;
  timeZone: string;
  isBuyer: boolean;
  isSeller: boolean;
  defaultCurrencyCode: string;
  isoLanguageCode: any;
  isoCountryCode: string;
}

interface workspacesDetails {
  id: string;
  clientId: string;
  clientSecret: string;
  token: string;
  createdDate: string;
  updatedDate: string;
  isDisable: boolean;
  workspaceId: string;
  workspace: workspace;
}

export interface WorkspaceAutResponse {
  workspacesDetails: workspacesDetails;
  statusCode: number;
  responseStatus: string;
}
