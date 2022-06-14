import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type AuthStackParamList = {
  OtpScreen: { otp: string; mobileNumber: string };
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
};
export type HomeStackNavProps<T extends keyof HomeStackParamList> = {
  navigation: NativeStackNavigationProp<HomeStackParamList, T>;
  route: RouteProp<HomeStackParamList, T>;
};
