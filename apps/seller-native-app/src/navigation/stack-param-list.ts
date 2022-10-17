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

export type BottomNavigationStackParamList = {};
export type BottomNavigationStackNavProps<
  T extends keyof BottomNavigationStackParamList
> = {
  navigation: NativeStackNavigationProp<BottomNavigationStackParamList, T>;
  route: RouteProp<BottomNavigationStackParamList, T>;
};

export type HomeStackParamList = {
  PrincipalScreen: undefined;
  FeedsScreen: undefined;
  ZonoMoneyScreen: undefined;
};
export type HomeStackNavProps<T extends keyof HomeStackParamList> = {
  navigation: NativeStackNavigationProp<HomeStackParamList, T>;
  route: RouteProp<HomeStackParamList, T>;
};

export type ChannelsStackParamList = {
  MyChannelScreen: undefined;
  PrincipalChannelScreen: undefined;
  CustomerScreen: undefined;
  ThreadsScreen: undefined;
};
export type ChannelsStackNavProps<T extends keyof ChannelsStackParamList> = {
  navigation: NativeStackNavigationProp<ChannelsStackParamList, T>;
  route: RouteProp<ChannelsStackParamList, T>;
};

export type OutstandingStackParamList = {
  CollectionScreen: undefined;
};
export type OutstandingStackNavProps<
  T extends keyof OutstandingStackParamList
> = {
  navigation: NativeStackNavigationProp<OutstandingStackParamList, T>;
  route: RouteProp<OutstandingStackParamList, T>;
};

export type ZonoMoneyStackParamList = {};
export type ZonoMoneyStackNavProps<T extends keyof ZonoMoneyStackParamList> = {
  navigation: NativeStackNavigationProp<ZonoMoneyStackParamList, T>;
  route: RouteProp<ZonoMoneyStackParamList, T>;
};

export type MoreStackParamList = {};
export type MoreStackNavProps<T extends keyof MoreStackParamList> = {
  navigation: NativeStackNavigationProp<MoreStackParamList, T>;
  route: RouteProp<MoreStackParamList, T>;
};

export type PaymentStackParamList = {
  RecordPaymentScreen: undefined;
};
export type PaymentStackNavProps<T extends keyof PaymentStackParamList> = {
  navigation: NativeStackNavigationProp<PaymentStackParamList, T>;
  route: RouteProp<PaymentStackParamList, T>;
};
