import {
  AddMobileScreen,
  FirmDetailsScreen,
  InviteLoadingScreen,
  LoginScreen,
  OtpScreen,
  WorkspaceSuccessScreen,
} from '../../../screens';

const onboardingRoutes = [
  {
    value: '/onboarding',
    element: InviteLoadingScreen,
  },
  {
    value: '/login',
    element: LoginScreen,
  },
  {
    value: '/otp',
    element: OtpScreen,
  },
  {
    value: '/addMobile',
    element: AddMobileScreen,
  },
  {
    value: '/firmDetails',
    element: FirmDetailsScreen,
  },
  {
    value: '/workspaceSuccess',
    element: WorkspaceSuccessScreen,
  },
];

export default onboardingRoutes;
