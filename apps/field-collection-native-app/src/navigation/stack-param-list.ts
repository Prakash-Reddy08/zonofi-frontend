import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  OtpScreen: { mobileNumber: string };
  LoginScreen: undefined;
  OneTimePasswordLockScreen: undefined;
  MobileNumberChangeScreen: undefined;
};
export type AuthStackNavProps<T extends keyof AuthStackParamList> = {
  navigation: NativeStackNavigationProp<AuthStackParamList, T>;
  route: RouteProp<AuthStackParamList, T>;
};

export type HomeStackParamList = {};
export type HomeStackNavProps<T extends keyof HomeStackParamList> = {
  navigation: NativeStackNavigationProp<HomeStackParamList, T>;
  route: RouteProp<HomeStackParamList, T>;
};

export type BottomNavigationStackParamList = {
  HomeScreen: undefined;
  DayBookScreen: undefined;
  RoutesScreen: {
    screen: string;
  };
  SettingsScreen: undefined;
};
export type BottomNavigationStackNavProps<
  T extends keyof BottomNavigationStackParamList
> = {
  navigation: NativeStackNavigationProp<BottomNavigationStackParamList, T>;
  route: RouteProp<BottomNavigationStackParamList, T>;
};

export type CollectionStackParamList = {
  InvoiceDetailsScreen: undefined;
  CollectionScreen: undefined;
};

export type CollectionStackNavProps<T extends keyof CollectionStackParamList> =
  {
    navigation: NativeStackNavigationProp<CollectionStackParamList, T>;
    route: RouteProp<CollectionStackParamList, T>;
  };

export type DayBookStackParamList = {
  DayBookScreen: undefined;
  CollectionReportScreen: {
    selectedDate: string;
  };
};

export type DayBookStackNavProps<T extends keyof DayBookStackParamList> = {
  navigation: NativeStackNavigationProp<DayBookStackParamList, T>;
  route: RouteProp<DayBookStackParamList, T>;
};

export type PaymentStackParamList = {
  PaymentInputScreen: { editPayment?: boolean };
  InvoiceSettlementScreen: { editPayment?: boolean };
  QRPaymentScreen: { paymentRequestId: string };
  PaymentSuccessScreen: {
    paymentID: string;
  };
  ManualPaymentScreen: { paymentRequestId: string };
  CheckInSuccessScreen: undefined;
};
export type PaymentStackNavProps<T extends keyof PaymentStackParamList> = {
  navigation: NativeStackNavigationProp<PaymentStackParamList, T>;
  route: RouteProp<PaymentStackParamList, T>;
};
