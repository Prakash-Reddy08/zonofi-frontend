import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  FilterInputs,
  RecentSearchTypes,
  ValidateGstInResponse,
} from '@zonofi/seller-rtk-store';
import { DateRangeInString, RouteDataType } from '../types';

/**
 * @description
 * RootStackParamList
 * This is the params that these screens recieve when navigating.
 *
 * @property SplashScreen - Represents the Splash screen with no navigation parameters.
 * @docsCategory StackParamList
 */
export type RootStackParamList = {
  SplashScreen: undefined;
  AuthStack: undefined;
  PrincipalStack: undefined;
  BottomNavigationStack: undefined;
  BottomNavigationSalesRepStack: undefined;
  QuickLinksStack: undefined;
  CartStack: undefined;
  OrderStack: undefined;
  ReturnsStack: undefined;
  AccountStack: undefined;
  SalesRepPrincipalDetailsScreen: { address: string };
  ZonoDistributorBottomNavigationStack: undefined;
  SideDrawerStack: undefined;
  ThreadsStack: undefined;
  CustomerStack: undefined;
  SellerActionStack: undefined;
  NotificationEnableScreen: undefined;
  BuyerToSellerStack: undefined;
};

/**
 * @description
 * AuthStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof AuthStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AuthStackParamList for the given screen.
 */
export type RootStackNavProps<T extends keyof RootStackParamList> = {
  navigation: NativeStackNavigationProp<RootStackParamList, T>;
  route: RouteProp<RootStackParamList, T>;
};

/**
 * @description
 * AuthStackParamList
 * This is the params that these screens recieve when navigating.
 *
 * @property LoginScreen - Represents the Login screen with no navigation parameters.
 * @property OtpScreen - Represents the OTP (One-Time Password) screen with a single navigation parameter.
 *   - `mobileNumber`: A string representing the mobile number to be used for OTP verification.
 *
 * @docsCategory StackParamList
 */
export type AuthStackParamList = {
  OnboardingScreen: undefined;
  LoginScreen: {
    errorState?: {
      errorMessage: string;
    };
    verifyingInviteMobileNumber?: boolean;
  };
  OtpScreen: {
    inputValue: string;
    isMobile: boolean;
    mfaStatus: boolean;
    verifyingInviteMobileNumber?: boolean;
    notAvailableChannel?: 'mobile' | 'email';
  };
  CustomerMobileOnboardingScreen: { email: string };
  AddAuthChannelScreen: {
    channel: 'mobile' | 'email';
    existingContact: string;
  };
  PrincipleInviteScreen: undefined;
};

/**
 * @description
 * AuthStackNavProps
 * This is to type the navigation props of a react native screen.
 *
 * @typeParam T - A generic type parameter that should be a keyof AuthStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in AuthStackParamList for the given screen.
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
 * @property ReturnsScreen - Represents the Returns screen with no navigation parameters.
 * @property MoreOptionsScreen - Represents the MoreOptions screen with no navigation parameters.
 */
export type BottomNavigationStackParamList = {
  HomeScreen: {
    bottomInsets: number;
  };
  CustomersScreen: {
    bottomInsets: number;
  };
  ThreadsScreen: {
    bottomInsets: number;
  };
  MoreOptionsScreen: {
    bottomInsets: number;
  };
  DayBookScreen: {
    bottomInsets: number;
  };
  PrincipalSelectionScreen: {
    bottomInsets: number;
  };
  OffersScreen: {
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
  T extends keyof BottomNavigationStackParamList
> = {
  navigation: NativeStackNavigationProp<BottomNavigationStackParamList, T>;
  route: RouteProp<BottomNavigationStackParamList, T>;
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
 * @property ReturnsScreen - Represents the Returns screen with no navigation parameters.
 * @property MoreOptionsScreen - Represents the MoreOptions screen with no navigation parameters.
 */
export type BottomNavigationSalesRepStackParamList = {
  SalesRepHomeScreen: {
    bottomInsets: number;
    onPressFeeds?: () => void;
    onPressPrincipalItem?: () => void;
  };
  MoreOptionsScreen: undefined;
  CustomersScreen: {
    bottomInsets: number;
  };
  DayBookScreen: {
    bottomInsets: number;
    id?: number;
    dateRange?: DateRangeInString;
  };
  ThreadsScreen: {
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
export type BottomNavigationSalesRepStackNavProps<
  T extends keyof BottomNavigationSalesRepStackParamList
> = {
  navigation: NativeStackNavigationProp<
    BottomNavigationSalesRepStackParamList,
    T
  >;
  route: RouteProp<BottomNavigationSalesRepStackParamList, T>;
};

/**
 * @description TypeScript type definition for ZonoDistributorBottomNavigationStackParamList.
 *
 * Represents the navigation parameter types for the Zono Distributor Bottom Navigation Stack in a React Native app.
 * It defines the available screens with no navigation parameters.
 *
 * @example
 * ```
 * // Sample usage:
 * type ScreenParams = ZonoDistributorBottomNavigationStackParamList;
 * ```
 *
 * @property ZonoDistributorHomeScreen
 * @property ZonoDistributorPrincipalSelectionScreen
 * @property MoreOptionsScreen
 * @property SellerScreen
 * @property ThreadsScreen
 * @property OffersScreen
 */
export type ZonoDistributorBottomNavigationStackParamList = {
  ZonoDistributorHomeScreen: {
    bottomInsets: number;
    onPressFeeds?: () => void;
    onPressPrincipalItem?: () => void;
  };
  ZonoDistributorPrincipalSelectionScreen: {
    bottomInsets: number;
  };
  MoreOptionsScreen: undefined;
  SellerScreen: {
    bottomInsets: number;
  };
  ThreadsScreen: {
    bottomInsets: number;
  };
  OffersScreen: {
    bottomInsets: number;
  };
  SideDrawerStack: undefined;
};

/**
 * TypeScript type definition for ZonoDistributorBottomNavigationStackNavProps.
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
 * @typeParam T - A generic type parameter that should be a keyof ZonoDistributorBottomNavigationStackParamList. It determines the screen for which navigation and route props are defined.
 *
 * @property navigation - Represents the navigation prop provided by the React Navigation library for the specified screen.
 * @property route - Represents the route prop provided by the React Navigation library for the specified screen.
 *   - The type of the route prop corresponds to the navigation parameters defined in ZonoDistributorBottomNavigationStackParamListfor the given screen.
 */
export type ZonoDistributorBottomNavigationStackNavProps<
  T extends keyof ZonoDistributorBottomNavigationStackParamList
> = {
  navigation: NativeStackNavigationProp<
    ZonoDistributorBottomNavigationStackParamList,
    T
  >;
  route: RouteProp<ZonoDistributorBottomNavigationStackParamList, T>;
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
  T extends keyof PrincipalSideBarStackParamList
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
  LedgerDetailsScreen: { id: number; docNumber: string };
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
  FAQScreen: undefined;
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
  CartScreen: { bottomInsets: number };
  PoDetailsScreen: { bottomInsets: number; id: string };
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
    appliedFilters: FilterInputs;
  };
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

export type ReturnStackParamList = {
  ReturnDetailsScreen: { id: number };
};

export type ReturnStackNavProps<T extends keyof ReturnStackParamList> = {
  navigation: NativeStackNavigationProp<ReturnStackParamList, T>;
  route: RouteProp<ReturnStackParamList, T>;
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
 * @property AccountScreen - Represents the Account screen with no navigation parameters.
 * @property PersonalDetailsScreen - Represents the Personal details screen with no navigation parameters.
 * @property FirmDetailsScreen - Represents the Firm details screen with no navigation parameters.
 * @property NotificationSettingScreen - Represents the Notification settings screen with no navigation parameters.
 */
export type AccountStackParamList = {
  AccountScreen: undefined;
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
 * type AccountScreenProps = AccountStackNavProps<'AccountScreen'>;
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
 * @property AboutScreen
 * @property AcountScreen
 *
 */
export type SideDrawerStackParamList = {
  BottomNavigationStack: undefined;
  AboutScreen: undefined;
  AccountScreen: undefined;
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
 * type AccountScreenProps = AccountStackNavProps<'AccountScreen'>;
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
  };
  IssueThreadScreen: {
    id: string;
  };
  ClosedThreadScreen: {
    isClosedThread: boolean;
  };
  MediaScreen: undefined;
  ThreadDetails: undefined;
  ThreadSearchScreen: {
    searchType: RecentSearchTypes;
  };
  MmemberViewInfoScreen: {
    data: RouteDataType;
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
    inviteId?: string;
  };
  CustomerSelectionScreen: {
    headerText: string;
    navigationScreen: string;
  };
  CustomerCFAsPreviewScreen: { data: any };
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
  PaymentRequestScreen: { initialPage?: number };
  PaymentAddQRScreen: { data?: any };
  PaymentFromInvoicesScreen: { data?: any[] };
  ListScreen: {
    screenName: string;
    type: string;
    isHideAddToCartOrOrder?: boolean;
  };
  PreviewScreen: {
    data: any[];
    channel: any;
    isHideAddToCartOrOrder?: boolean;
    type?: string;
  };
  ListSearchScreen: { type?: string; isHideAddToCartOrOrder?: boolean };
  OrderProcessScreen: {
    fileSource: string;
    contentType: string;
  };
  PriceListScreen: undefined;
  PriceListSearchScreen: undefined;
  SendLedgerScreen: undefined;
  SendCampaignListScreen: undefined;
  CreateNewCampaignScreen: { id?: string };
  CollectPaymentScreen: {
    fileSource: string;
    contentType: string;
  };
  PaymentConfirmationScreen: {
    amount: string;
    type: string;
  };
  AddProductScreen: {
    id?: number;
    isForCurrentCustomer?: boolean;
  };
  CampaignDetailsScreen: { id: string };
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
  T extends keyof SellerActionStackParamList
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
  CampaignStatusScreen: undefined;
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
  T extends keyof BuyerToSellerStackParamList
> = {
  navigation: NativeStackNavigationProp<BuyerToSellerStackParamList, T>;
  route: RouteProp<BuyerToSellerStackParamList, T>;
};
