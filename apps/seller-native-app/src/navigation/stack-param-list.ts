import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  LoginScreen: undefined;
  OtpScreen: { mobileNumber: string };
};
export type AuthStackNavProps<T extends keyof AuthStackParamList> = {
  navigation: NativeStackNavigationProp<AuthStackParamList, T>;
  route: RouteProp<AuthStackParamList, T>;
};

export type BottomNavigationStackParamList = {
  CustomersScreen: undefined;
};
export type BottomNavigationStackNavProps<
  T extends keyof BottomNavigationStackParamList
> = {
  navigation: NativeStackNavigationProp<BottomNavigationStackParamList, T>;
  route: RouteProp<BottomNavigationStackParamList, T>;
};

export type HomeSideBarStackParamList = {
  PrincipalScreen: undefined;
  FeedsScreen: undefined;
  ZonoMoneyScreen: undefined;
};
export type HomeSideBarStackNavProps<
  T extends keyof HomeSideBarStackParamList
> = {
  navigation: NativeStackNavigationProp<HomeSideBarStackParamList, T>;
  route: RouteProp<HomeSideBarStackParamList, T>;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
};
export type HomeStackNavProps<T extends keyof HomeStackParamList> = {
  navigation: NativeStackNavigationProp<HomeStackParamList, T>;
  route: RouteProp<HomeStackParamList, T>;
};

export type PrincipalStackParamList = {
  ChequeBookScreen: undefined;
  LedgerScreen: {
    partyWorkspaceId: string;
    partyName: string;
  };
};
export type PrincipalStackNavProps<T extends keyof PrincipalStackParamList> = {
  navigation: NativeStackNavigationProp<PrincipalStackParamList, T>;
  route: RouteProp<PrincipalStackParamList, T>;
};

export type MicroAppStackParamList = {
  OrdersScreen: {
    orderId: string | undefined;
    channelId?: string;
  };
  ClaimsScreen: {
    claimId: string | undefined;
    channelId?: string;
  };
};
export type MicroAppStackNavProps<T extends keyof MicroAppStackParamList> = {
  navigation: NativeStackNavigationProp<MicroAppStackParamList, T>;
  route: RouteProp<MicroAppStackParamList, T>;
};

export type ChannelsStackParamList = {
  MyChannelScreen: undefined;
  PrincipalChannelScreen: undefined;
  CustomerScreen: undefined;
  ThreadsScreen: undefined;
  CreateChannelScreen: undefined;
  AddChannelScreen: { channelId: string; channelName: string };
  ChannelDetailsScreen: { channelId: string };
  ChatBoxScreen: { channelId: string };
  EditChannelScreen: { channelId: string; channelName?: string };
  AddMemberScreen: { channelId: string };
  ThreadDetailsScreen: { threadId: string };
};
export type ChannelsStackNavProps<T extends keyof ChannelsStackParamList> = {
  navigation: NativeStackNavigationProp<ChannelsStackParamList, T>;
  route: RouteProp<ChannelsStackParamList, T>;
};

export type ChatsStackParamList = {
  ChatBoxScreen: { channelId: string };
};
export type ChatsStackNavProps<T extends keyof ChatsStackParamList> = {
  navigation: NativeStackNavigationProp<ChatsStackParamList, T>;
  route: RouteProp<ChatsStackParamList, T>;
};

export type CustomerStackParamList = {
  CustomerSideBarStack: undefined;
  CustomerProfileScreen: undefined;
  CustomerScreen: undefined;
  AddCustomerScreen: undefined;
};
export type CustomerStackNavProps<T extends keyof CustomerStackParamList> = {
  navigation: NativeStackNavigationProp<CustomerStackParamList, T>;
  route: RouteProp<CustomerStackParamList, T>;
};

export type CustomerSideBarStackParamList = {
  OutstandingScreen: undefined;
  OverdueScreen: undefined;
  AllCustomersScreen: undefined;
};
export type CustomerSideBarStackNavProps<
  T extends keyof CustomerSideBarStackParamList
> = {
  navigation: NativeStackNavigationProp<CustomerSideBarStackParamList, T>;
  route: RouteProp<CustomerSideBarStackParamList, T>;
};

export type SettingsStackParamList = {
  LogoutScreen: undefined;
};
export type SettingsStackNavProps<T extends keyof SettingsStackParamList> = {
  navigation: NativeStackNavigationProp<SettingsStackParamList, T>;
  route: RouteProp<SettingsStackParamList, T>;
};

export type PaymentStackParamList = {
  PaymentsScreen: undefined;
  PaymentDetailsScreen: { paymentId: string };
};
export type PaymentStackNavProps<T extends keyof PaymentStackParamList> = {
  navigation: NativeStackNavigationProp<PaymentStackParamList, T>;
  route: RouteProp<PaymentStackParamList, T>;
};

export type OnboardingStackParamList = {
  TeamInviteScreen: undefined;
  GetStartedScreen: undefined;
  UserCreationScreen: undefined;
  FirmCreationScreen: undefined;
  FirmLocationScreen: undefined;
  WorkspaceSuccessScreen: undefined;
  InviteSuccessScreen: undefined;
  PrincipalInviteScreen: undefined;
  PrincipalInviteAcceptScreen: undefined;
};
export type OnboardingStackNavProps<T extends keyof OnboardingStackParamList> =
  {
    navigation: NativeStackNavigationProp<OnboardingStackParamList, T>;
    route: RouteProp<OnboardingStackParamList, T>;
  };

export type KycStackParamList = {
  KycStepsScreen: undefined;
  AadharOtpScreen: undefined;
  FindIfscScreen: undefined;
  KycSubmissionScreen: undefined;
};
export type KycStackNavProps<T extends keyof KycStackParamList> = {
  navigation: NativeStackNavigationProp<KycStackParamList, T>;
  route: RouteProp<KycStackParamList, T>;
};

export type RecordPaymentStackParamList = {
  QrCodeScreen: undefined;
  RecordPaymentScreen: undefined;
  PaymentReceiptScreen: undefined;
  ManualPaymentScreen: undefined;
};
export type RecordPaymentStackNavProps<
  T extends keyof RecordPaymentStackParamList
> = {
  navigation: NativeStackNavigationProp<RecordPaymentStackParamList, T>;
  route: RouteProp<RecordPaymentStackParamList, T>;
};

export type TeamMemberStackParamList = {
  TeamScreen: undefined;
  AddTeamMemberScreen: undefined;
};
export type TeamMemberStackNavProps<T extends keyof TeamMemberStackParamList> =
  {
    navigation: NativeStackNavigationProp<TeamMemberStackParamList, T>;
    route: RouteProp<TeamMemberStackParamList, T>;
  };
