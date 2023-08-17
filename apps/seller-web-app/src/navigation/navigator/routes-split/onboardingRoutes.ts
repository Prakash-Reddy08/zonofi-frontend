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
    path: '/onboarding',
    element: InviteLoadingScreen,
  },
  {
    path: '/login',
    element: LoginScreen,
  },
  {
    path: '/otp',
    element: OtpScreen,
  },
  {
    path: '/addMobile',
    element: AddMobileScreen,
  },
  {
    path: '/firmDetails',
    element: FirmDetailsScreen,
  },
  {
    path: '/workspaceSuccess',
    element: WorkspaceSuccessScreen,
  },
];

export default onboardingRoutes;
