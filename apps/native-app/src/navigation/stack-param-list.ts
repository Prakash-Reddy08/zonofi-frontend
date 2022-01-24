import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'


export type OnboardingStackParamList = {
  SplashScreen: undefined
  Onboarding: undefined
  ChooseUsernameScreen: undefined
  DifficultyLevelScreen: undefined
  ReferralScreen: undefined
  ACLOnboardingScreen: undefined
  AnimatedSplashScreen: undefined
}

export type OnboardingStackNavProps<T extends keyof OnboardingStackParamList> = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, T>
  route: RouteProp<OnboardingStackParamList, T>
}


export type AuthStackParamList = {
    SplashScreen: undefined
    OtpScreen: undefined
    LoginScreen:undefined
}

export type AuthStackNavProps<T extends keyof AuthStackParamList> = {
  navigation: NativeStackNavigationProp<AuthStackParamList, T>
  route: RouteProp<AuthStackParamList, T>
}

export type HomeStackParamList = {
    HomeScreen:undefined
    VendorScreen:undefined
    RewardScreen:undefined
  }
  
  export type HomeStackNavProps<
    T extends keyof HomeStackParamList
  > = {
    navigation: NativeStackNavigationProp<HomeStackParamList, T>
    route: RouteProp<HomeStackParamList, T>
  }
