import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type OnboardingStackParamList = {
  invite: { inviteId?: string };
  login: { isMobile?: boolean };
  otp: { value: string; isMobile: boolean };
  firmDetails: undefined;
};
export type OnboardingStackNavProps<T extends keyof OnboardingStackParamList> =
  {
    navigation: NativeStackNavigationProp<OnboardingStackParamList, T>;
    route: RouteProp<OnboardingStackParamList, T>;
  };

export type AppStackParamList = {
  home: undefined;
};
export type AppStackNavProps<T extends keyof AppStackParamList> = {
  navigation: NativeStackNavigationProp<AppStackParamList, T>;
  route: RouteProp<AppStackParamList, T>;
};
