import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  CheckoutOrder,
  Invoice,
  OrderSourceFiles,
  ProductVariantStateData,
  RecentSearchTypes,
  ValidateGstInResponse,
} from '@zonofi/seller-rtk-store';
import {
  AuthErrorState,
  CollectMediaItem,
  DateRangeInString,
  PaymentDetailsState,
  RouteDataType,
} from '../types';
import { MessageEnvelope } from '@zonofi/common';

/**
 * Defines the navigation structure for the app's root stack.
 * Each key represents a screen or stack within the app, and the value specifies the parameters that screen or stack expects.
 * Use `undefined` for screens or stacks that do not expect parameters.
 *
 * @export
 * @typedef RootStackParamList
 * @property SplashScreen - Screen displayed during app initialization.
 * @property AuthStack - Stack for authentication-related screens.
 * @property NotificationEnableScreen - Screen to enable or configure notifications.
 * @property SideDrawerStack - Stack for the side drawer navigation.
 * @property QuickLinksStack - Stack for quick navigation links.
 * @property CustomerStack - Stack for customer-related screens.
 * @property CartStack - Stack for managing the shopping cart.
 * @property OrderStack - Stack for viewing and managing orders.
 * @property AccountStack - Stack for account settings and profile screens.
 * @property ThreadsStack - Stack for message threads or discussions.
 * @property SellerActionStack - Stack for seller-specific actions and features.
 * @property BuyerToSellerStack - Stack for interactions between buyers and sellers.\
 * @property CampaignStack - Stack for campaign-related features and screens.
 * @property SalesStack - Stack for sales-related features and screens.
 */
export type RootStackParamList = {
  SplashScreen: undefined;
  AuthStack: undefined;
  NotificationEnableScreen: undefined;
  SideDrawerStack: undefined;
  QuickLinksStack: undefined;
  CustomerStack: undefined;
  CartStack: undefined;
  OrderStack: undefined;
  AccountStack: undefined;
  ThreadsStack: undefined;
  SellerActionStack: undefined;
  BuyerToSellerStack: undefined;
  CampaignStack: undefined;
  SalesStack: undefined;
};

/**
 * Type defining navigation and route props for a specific screen in the root stack.
 * The generic `T` must be a key of `RootStackParamList`, allowing precise typing of navigation and route props.
 *
 * @export
 * @typedef RootStackNavProps
 * @template T - The specific screen or stack in the root stack.
 * @property navigation - Navigation object for the screen or stack.
 * @property route - Route object containing parameters for the screen or stack.
 */
export type RootStackNavProps<T extends keyof RootStackParamList> = {
  navigation: NativeStackNavigationProp<RootStackParamList, T>;
  route: RouteProp<RootStackParamList, T>;
};

/**
 * Defines the navigation structure for the authentication stack.
 * Each key represents a screen within the authentication stack and specifies the parameters expected by that screen.
 * Use `undefined` for screens that do not require parameters, and optional types for screens with optional parameters.
 *
 * @export
 * @typedef {AuthStackParamList}
 * @property OnboardingScreen - Screen for onboarding new users.
 * @property LoginScreen - Login screen parameters.
 * - `errorState` (optional): An object containing details about an authentication error.
 * @property OtpScreen - OTP screen parameters.
 * - `inputValue` (optional): The user's input value, such as an OTP code.
 * - `isMobile`: Indicates whether the channel is mobile.
 * - `mfaStatus` (optional): The multi-factor authentication status.
 * - `notAvailableChannel` (optional): Specifies an unavailable channel ('email' or 'mobile').
 * @property PrincipleInviteScreen - Screen for managing principal invites.
 */
export type AuthStackParamList = {
  OnboardingScreen: undefined;
  LoginScreen?: {
    errorState?: AuthErrorState;
  };
  OtpScreen: {
    inputValue?: string;
    isMobile: boolean;
    mfaStatus?: boolean;
    notAvailableChannel?: 'email' | 'mobile';
  };
  PrincipleInviteScreen: undefined;
};

/**
 * Type defining navigation and route props for a specific screen in the authentication stack.
 * The generic `T` must be a key of `AuthStackParamList`, enabling precise typing for navigation and route props.
 *
 * @export
 * @typedef {AuthStackNavProps}
 * @template T - The specific screen in the authentication stack.
 * @property navigation - Navigation object for the screen.
 * @property route - Route object containing parameters for the screen.
 */
export type AuthStackNavProps<T extends keyof AuthStackParamList> = {
  navigation: NativeStackNavigationProp<AuthStackParamList, T>;
  route: RouteProp<AuthStackParamList, T>;
};

/**
 * @description TypeScript type definition for BottomNavigationStackParamList.
 *
 * Represents the navigation parameter types for the Bottom Navigation Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = BottomNavigationStackParamList;
 * ```
 *
 * @property HomeScreen - Represents the Home screen with no navigation parameters.
 * @property CartScreen - Represents the Cart screen with no navigation parameters.
 * @property OrdersScreen - Represents the Orders screen with no navigation parameters.
 * @property MoreOptionsScreen - Represents the MoreOptions screen with no navigation parameters.
 */
export type BottomNavigationStackParamList = {
  HomeScreen: {
    bottomInsets: number;
  };
  ThreadsScreen: {
    bottomInsets: number;
    refetch?: boolean;
    newCustomer?: {
      name: string;
      address?: string;
      routeName?: string;
    };
  };
  MoreOptionsScreen: {
    bottomInsets: number;
  };
  DayBookScreen: {
    bottomInsets: number;
    id: number;
  };
  PrincipalSelectionScreen: {
    bottomInsets: number;
  };
  OffersScreen: {
    bottomInsets: number;
  };
  PromotionsListScreen: {
    bottomInsets: number;
  };
};

/**
 * TypeScript type definition for BottomNavigationStackNavProps.
 *
 * Represents the navigation and route props for the screens in the Bottom Navigation Stack of a React Native app.
 * It is a generic type that takes a union of keys from the BottomNavigationStackParamList as its type parameter.
 *
 * @example
 * ```
 * // Sample usage:
 * type HomeScreenProps = BottomNavigationStackNavProps<'HomeScreen'>;
 * type CartScreenProps = BottomNavigationStackNavProps<'CartScreen'>;
 * ```
 *
 * @typeParam T - A generic type parameter that should be a keyof BottomNavigationStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in BottomNavigationStackParamList for the given screen.
 */
export type BottomNavigationStackNavProps<
  T extends keyof BottomNavigationStackParamList,
> = {
  navigation: NativeStackNavigationProp<BottomNavigationStackParamList, T>;
  route: RouteProp<BottomNavigationStackParamList, T>;
};

/**
 * TypeScript type definition for PrincipalSideBarStackParamList.
 *
 * Represents the navigation parameter types for the Principal SideBar Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = PrincipalSideBarStackParamList;
 * ```
 *
 * @property HomeScreen - Represents the Home screen with no navigation parameters.
 */
export type PrincipalSideBarStackParamList = {
  HomeScreen: {
    bottomInsets: number;
  };
};

/**
 * TypeScript type definition for PrincipalSideBarStackNavProps.
 *
 * Represents the navigation and route props for the screens in the Principal SideBar Stack of a React Native app.
 * It is a generic type that takes a union of keys from the PrincipalSideBarStackParamList as its type parameter.
 *
 * @example
 * ```
 * // Sample usage:
 * type HomeScreenProps = PrincipalSideBarStackNavProps<'HomeScreen'>;
 * ```
 *
 * @typeParam T - A generic type parameter that should be a keyof PrincipalSideBarStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in PrincipalSideBarStackParamList for the given screen.
 */
export type PrincipalSideBarStackNavProps<
  T extends keyof PrincipalSideBarStackParamList,
> = {
  navigation: NativeStackNavigationProp<PrincipalSideBarStackParamList, T>;
  route: RouteProp<PrincipalSideBarStackParamList, T>;
};

/**
 * @description
 * PrincipalStackParamList
 * This is the params that these screens recieve when navigating.
 *
 * @property PrincipalSelectionScreen - Represents the PrincipalSelectionScreen with no navigation parameters.
 *
 * @docsCategory StackParamList
 */
export type PrincipalStackParamList = {
  PrincipalSelectionScreen: undefined;
  NotificationEnableScreen: undefined;
};

/**
 * @description
 * PrincipalStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof PrincipalStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in PrincipalStackParamList for the given screen.
 */
export type PrincipalStackNavProps<T extends keyof PrincipalStackParamList> = {
  navigation: NativeStackNavigationProp<PrincipalStackParamList, T>;
  route: RouteProp<PrincipalStackParamList, T>;
};

/**
 * TypeScript type definition for QuickLinksStackParamList.
 *
 * Represents the navigation parameter types for the Quick Links Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = QuickLinksStackParamList;
 * ```
 *
 * @property ProductsScreen - Represents the Products screen with no navigation parameters.
 * @property ZonoMoneyScreen - Represents the ZonoMoney screen with no navigation parameters.
 * @property LedgerScreen - Represents the Ledger screen with no navigation parameters.
 * @property ChannelsScreen - Represents the Channels screen with no navigation parameters.
 */
export type QuickLinksStackParamList = {
  LedgerScreen: undefined;
  ProductsScreen: { id: number; isHideAddToCartOrOrder?: boolean };
  OrdersScreen: {
    bottomInsets: number;
    isThread?: boolean;
  };
  ProductDetailsScreen: { id: number };
  SchemeDetailsScreen: { id: number; isHideAddToCartOrOrder?: boolean };
  InvoiceScreen: { isPending?: boolean };
  InvoiceDetailsScreen: { id: string };
  HelpScreen: undefined;
  CustomerSelectionScreen: {
    headerText: string;
    navigationScreen: string;
  };
  PrincipalHomeScreen: undefined;
  FeedsScreen: undefined;
  SalesLeaderboardScreen: undefined;
  PaymentScreen: undefined;
  PaymentDetailsScreen: {
    id: string;
    screen?: string;
  };
  AttendanceScreen: undefined;
  CustomerCheckinListScreen: undefined;
};

/**
 * TypeScript type definition for QuickLinksStackNavProps.
 *
 * Represents the navigation and route props for the screens in the Quick Links Stack of a React Native app.
 * It is a generic type that takes a union of keys from the QuickLinksStackParamList as its type parameter.
 *
 * @example
 * ```
 * // Sample usage:
 * type ProductsScreenProps = QuickLinksStackNavProps<'ProductsScreen'>;
 * ```
 *
 * @typeParam T - A generic type parameter that should be a keyof QuickLinksStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in QuickLinksStackParamList for the given screen.
 */
export type QuickLinksStackNavProps<T extends keyof QuickLinksStackParamList> =
  {
    navigation: NativeStackNavigationProp<QuickLinksStackParamList, T>;
    route: RouteProp<QuickLinksStackParamList, T>;
  };

/**
 * @description
 * CartStackParamList
 * This is the params that these screens recieve when navigating.
 *
 * @property ProductsScreen - Represents the Products screen with no navigation parameters.
 *
 * @docsCategory StackParamList
 */
export type CartStackParamList = {
  CartScreen: { isNewOrder?: boolean };
  CartSuccessScreen: { data: { order: CheckoutOrder; skuCount: number } };
  MediaReferenceScreen: {
    data?: OrderSourceFiles;
  };
};

/**
 * @description
 * CartStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof CartStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AuthStackParamList for the given screen.
 */
export type CartStackNavProps<T extends keyof CartStackParamList> = {
  navigation: NativeStackNavigationProp<CartStackParamList, T>;
  route: RouteProp<CartStackParamList, T>;
};

/**
 * TypeScript type definition for OrderStackParamList.
 *
 * Represents the navigation parameter types for the Order stack in a navigation system.
 * It defines the available screens with no navigation parameters.
 *
 * @property OrderDetailsScreen - Represents the Order Details screen with no navigation parameters.
 * @property TrackPODetailsScreen - Represents the Track Purchase Order Details screen with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = OrderStackParamList;
 * ```
 *
 * @docsCategory StackParamList
 */
export type OrderStackParamList = {
  OrderDetailsScreen: {
    orderId: string;
    customerId?: string;
    fromDaybook?: boolean;
    fromCreateOrder?: boolean;
  };
  TrackPODetailsScreen: { id: string };
  ReorderSuccessScreen: { skuCount: string };
  OrderTagAssignScreen: {
    dateRange: DateRangeInString;
  };
  CreateOrderFromThreadScreen: undefined;
};

/**
 * @description
 * OrderStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof OrderStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AuthStackParamList for the given screen.
 */
export type OrderStackNavProps<T extends keyof OrderStackParamList> = {
  navigation: NativeStackNavigationProp<OrderStackParamList, T>;
  route: RouteProp<OrderStackParamList, T>;
};

/**
 * TypeScript type definition for AccountStackParamList.
 *
 * Represents the navigation parameter types for the Acccount Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = AccountStackParamList;
 * ```
 *
 * @property PersonalDetailsScreen - Represents the Personal details screen with no navigation parameters.
 * @property FirmDetailsScreen - Represents the Firm details screen with no navigation parameters.
 * @property NotificationSettingScreen - Represents the Notification settings screen with no navigation parameters.
 */
export type AccountStackParamList = {
  PersonalDetailsScreen: undefined;
  FirmDetailsScreen: undefined;
  NotificationSettingScreen: undefined;
  AboutScreen: undefined;
  PrivacyPolicyScreen: undefined;
  TermsAndPoliciesScreen: {
    variant: 'terms_and_conditions' | 'privacy_and_policies';
  };
};

/**
 * TypeScript type definition for AccountStackNavProps.
 *
 * Represents the navigation and route props for the screens in the Account Stack of a React Native app.
 * It is a generic type that takes a union of keys from the AccountStackParamList as its type parameter.
 *
 * @example
 * ```
 * // Sample usage:
 * type AccountScreenProps = AccountStackNavProps<'PersonalDetailsScreen'>;
 * ```
 *
 * @typeParam T - A generic type parameter that should be a keyof AccountStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AccountStackParamList for the given screen.
 */
export type AccountStackNavProps<T extends keyof AccountStackParamList> = {
  navigation: NativeStackNavigationProp<AccountStackParamList, T>;
  route: RouteProp<AccountStackParamList, T>;
};

/**
 * @description TypeScript type definition for SideDrawerStackParamList.
 *
 * Represents the navigation parameter types for the Side Drawer Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = SideDrawerStackParamList;
 * ```
 *
 *
 */
export type SideDrawerStackParamList = {
  BottomNavigationStack: undefined;
};

/**
 * TypeScript type definition for SideDrawerStackNavProps.
 *
 * Represents the navigation and route props for the screens in the Account Stack of a React Native app.
 * It is a generic type that takes a union of keys from the AccountStackParamList as its type parameter.
 *
 * @example
 * ```
 * // Sample usage:
 * type SideDrawerStackProps = SideDrawerStackNavProps<'BottomNavigationStack'>;
 * ```
 *
 * @typeParam T - A generic type parameter that should be a keyof AccountStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AccountStackParamList for the given screen.
 */
export type SideDrawerStackNavProps<T extends keyof SideDrawerStackParamList> =
  {
    navigation: NativeStackNavigationProp<SideDrawerStackParamList, T>;
    route: RouteProp<SideDrawerStackParamList, T>;
  };

/**
 * TypeScript type definition for ThreadsStackParamList.
 *
 * Represents the navigation parameter types for the Threads stack in a navigation system.
 * It defines the available screens with navigation parameters.
 *
 * @property ConversationScreen - Represents the Threads screen with navigation parameters.

 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = ThreadsStackParamList;
 * ```
 *
 * @docsCategory StackParamList
 */
export type ThreadsStackParamList = {
  ConversationScreen: {
    // to identify issue thread
    id?: string;
    fromNotification?: boolean;
    fromRoutes?: boolean;
  };
  IssueThreadScreen: {
    id: string;
    fromNotification?: boolean;
    fromRoutes?: boolean;
  };
  ClosedThreadScreen: undefined;
  MediaScreen: undefined;
  ThreadDetails: undefined;
  ThreadSearchScreen: {
    searchType: RecentSearchTypes;
  };
  MemberViewInfoScreen: {
    data: RouteDataType;
  };
  MessageInfoScreen: {
    msgEnvolope: MessageEnvelope;
  };
  RouteCustomersScreen: {
    id: string;
    scheduleId: string;
    name: string;
    newCustomer?: {
      name: string;
      address?: string;
    };
  };
  ConversationDetailsScreen: {
    conversationId: string;
    isNotification?: boolean;
  };
};

/**
 * @description
 * ThreadsStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof OrderStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in ThreadsStackParamList for the given screen.
 */
export type ThreadsStackNavProps<T extends keyof ThreadsStackParamList> = {
  navigation: NativeStackNavigationProp<ThreadsStackParamList, T>;
  route: RouteProp<ThreadsStackParamList, T>;
};

/**
 * @description TypeScript type definition for CustomerStackParamList.
 *
 * Represents the navigation parameter types for the Customer Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @property CustomerFirmDetailsScreen
 * @property SellerCustomerDetailScreen
 * @property CustomerSelectionScreen
 *
 */
export type CustomerStackParamList = {
  SellerCustomerDetailScreen: undefined;
  CustomerFirmDetailsScreen: {
    initialPage?: number;
    inviteId?: string;
  };
  CustomerSelectionScreen: {
    headerText: string;
    navigationScreen: string;
  };
  CustomerCFAsPreviewScreen: { data: any };
  AddCustomerScreen: { route?: { id: string; name: string } };
  AssignCfaScreen: undefined;
  AssignDivisionScreen: { data: any };
  AssignTeamMemberScreen: { inviteId: string };
  SegmentsScreen: { screen: string };
  AddressLocationScreen: undefined;
};

/**
 * @description
 * CustomerStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof CustomerStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in CustomerStackParamList for the given screen.
 */
export type CustomerStackNavProps<T extends keyof CustomerStackParamList> = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, T>;
  route: RouteProp<CustomerStackParamList, T>;
};

/**
 * @description TypeScript type definition for SellerActionStackParamList.
 *
 * Represents the navigation parameter types for the SellerAction Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @property UploadInvoiceScreen
 */
export type SellerActionStackParamList = {
  UploadInvoiceScreen: {
    customerId?: string;
    orderNumber?: string;
    orderId?: string;
    file?: {
      uri: string;
      type: string;
      size: number;
      name: string;
    };
  };
  PaymentRequestScreen: undefined;
  ListScreen: {
    isHideAddToCartOrOrder?: boolean;
  };
  PreviewScreen: {
    data: any[];
    channel: any;
    isHideAddToCartOrOrder?: boolean;
  };
  ListSearchScreen: { isHideAddToCartOrOrder?: boolean };
  OrderProcessScreen: {
    fileSource: string;
    contentType: string;
  };
  SendLedgerScreen: undefined;
  SendCampaignListScreen: undefined;
  CreateNewCampaignScreen: { id?: string };
  CollectPaymentScreen: {
    paymentData?: PaymentDetailsState;
    mediaData?: CollectMediaItem[];
    invoiceData?: Invoice[];
    isEditMode?: boolean;
    paymentId?: string;
    customerId?: string;
  };
  AddProductScreen: {
    id?: number;
    isForCurrentCustomer?: boolean;
    isCampaignFlow?: boolean;
  };
  DispatchDetailsScreen: {
    id: string;
  };
  UploadDispatchScreen: {
    customerId?: string;
    file?: {
      uri: string;
      type: string;
      size: number;
      name: string;
    };
  };
  ReviewInvoice: {
    customerId: string;
    invoiceIds: string[];
  };
  PendingInvoicesScreen: {
    isEdit?: boolean;
    paymentId?: string;
    customerId?: string;
  };
  SendOrderReceiptScreen: undefined;
  SendDispatchNoteScreen: undefined;
  SendPaymentReceiptScreen: undefined;
};

/**
 * @description
 * SellerActionStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof SellerActionStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in SellerActionStackParamList for the given screen.
 */

export type SellerActionStackNavProps<
  T extends keyof SellerActionStackParamList,
> = {
  navigation: NativeStackNavigationProp<SellerActionStackParamList, T>;
  route: RouteProp<SellerActionStackParamList, T>;
};

/**
 * @description TypeScript type definition for BuyerToSellerStackParamList.
 *
 * Represents the navigation parameter types for the Buyer To Seller Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 */
export type BuyerToSellerStackParamList = {
  BeginCampaignScreen: undefined;
  CreateCampaignScreen: {
    isNewCampaign: boolean;
  };
  ValidateGSTINDetailsScreen: {
    data: ValidateGstInResponse;
  };
  ContactsToCustomerScreen: undefined;
  SelectProductScreen: undefined;
  UploadProductScreen: undefined;
  CampaignStatusScreen: {
    id: string;
  };
  ReviewProductScreen: {
    data: ProductVariantStateData[];
  };
};

/**
 * @description
 * BuyerToSellerStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof BuyerToSellerStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in BuyerToSellerStackParamList for the given screen.
 */
export type BuyerToSellerStackNavProps<
  T extends keyof BuyerToSellerStackParamList,
> = {
  navigation: NativeStackNavigationProp<BuyerToSellerStackParamList, T>;
  route: RouteProp<BuyerToSellerStackParamList, T>;
};

/**
 * @description TypeScript type definition for CampaignStackParamList.
 *
 * Represents the navigation parameter types for the Campaign Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 */
export type CampaignStackParamList = {
  CampaignDetailsScreen: {
    id: string;
    fromScreen?: string;
    isMediaVisible?: boolean;
  };
  PromotionsSearchScreen: undefined;
  CampaignOrderScreen: { id: string };
  SelectCampaignTemplateScreen: { fromScreen?: string };
  CreateCampaignViaTemplate: { campaignId?: string; isEdit?: boolean };
  CampaignProductScreen: { campaignId?: string; isEdit?: boolean };
  CampaignCustomerScreen: { campaignId?: string; isEdit?: boolean };
  CampaignReviewScreenViaTemplate: { campaignId?: string; isEdit?: boolean };
  CampaignEditScreen: { campaignId: string };
};
/**
 * @description
 * CampaignStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof CampaignStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in CampaignStackParamList for the given screen.
 */
export type CampaignStackNavProps<T extends keyof CampaignStackParamList> = {
  navigation: NativeStackNavigationProp<CampaignStackParamList, T>;
  route: RouteProp<CampaignStackParamList, T>;
};

/**
 * @description TypeScript type definition for SalesStackParamList.
 *
 * Represents the navigation parameter types for the Sales Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 */
export type SalesStackParamList = {
  ProductStockScreen: undefined;
  CheckinScreen: { isOpenChatAction?: boolean };
  ProductStockListScreen: undefined;
};
/**
 * @description
 * SalesStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof SalesStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in SalesStackParamList for the given screen.
 */
export type SalesStackNavProps<T extends keyof SalesStackParamList> = {
  navigation: NativeStackNavigationProp<SalesStackParamList, T>;
  route: RouteProp<SalesStackParamList, T>;
};
