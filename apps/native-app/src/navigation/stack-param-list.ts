import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type OnboardingStackParamList = {
  OnboardingSwiperScreen: undefined;
};

export type OnboardingStackNavProps<T extends keyof OnboardingStackParamList> =
  {
    navigation: NativeStackNavigationProp<OnboardingStackParamList, T>;
    route: RouteProp<OnboardingStackParamList, T>;
  };

export type AuthStackParamList = {
  SplashScreen: undefined;
  OtpScreen: {
    otp: string;
    mobileNumber: string;
  };
  LoginScreen: undefined;
  OneTimePasswordLockScreen: undefined;
  MobileNumberChangeScreen: undefined;
};

export type AuthStackNavProps<T extends keyof AuthStackParamList> = {
  navigation: NativeStackNavigationProp<AuthStackParamList, T>;
  route: RouteProp<AuthStackParamList, T>;
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  VendorScreen: undefined;
  RewardScreen: undefined;
};

export type HomeStackNavProps<T extends keyof HomeStackParamList> = {
  navigation: NativeStackNavigationProp<HomeStackParamList, T>;
  route: RouteProp<HomeStackParamList, T>;
};

export type VendorStackParamList = {
  VendorPaymentScreen: undefined;
  VendorPaymentDetailsScreen: undefined;
  VendorHomeScreen: undefined;
  VendorDetailScreen: undefined;
  PaymentSuccessScreen: {
    orderId: string;
  };
  PaymentLoadingScreen: undefined;
  VendorInvoiceScreen: undefined;
  UpiOptionsScreen: undefined;
  UpiPaymentVerificationTimerScreen:{
    paymentRequestId: string
  }
  InvoiceScreen: {
    invoiceId: string;
  };
  DownloadReceiptScreen: {
    paymentId : string
    donwloadReceipt?: (paymentId:string) => void
  };
  UpiQRCodeScreen: {
    paymentRequestId: string
  }
};

export type VendorStackNavProps<T extends keyof VendorStackParamList> = {
  navigation: NativeStackNavigationProp<VendorStackParamList, T>;
  route: RouteProp<VendorStackParamList, T>;
};

export type BankAccountLinkageStackParamList = {
  AddBankDetailsScreen: undefined;
  CashbackSuccessScreen: undefined;
  AddBankUpiSuccessScreen: undefined;
};

export type BankAccountLinkageStackNavProps<
  T extends keyof BankAccountLinkageStackParamList
> = {
  navigation: NativeStackNavigationProp<BankAccountLinkageStackParamList, T>;
  route: RouteProp<BankAccountLinkageStackParamList, T>;
};

export type ProfileStackParamList = {
  HomeScreen: undefined;
  CashbackLedgerScreen: undefined;
  ChangeBankAccountScreen: undefined;
  UserProfileScreen: undefined;
  ZCoinLedgerScreen: undefined;
};

export type ProfileStackNavProps<T extends keyof ProfileStackParamList> = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, T>;
  route: RouteProp<ProfileStackParamList, T>;
};
