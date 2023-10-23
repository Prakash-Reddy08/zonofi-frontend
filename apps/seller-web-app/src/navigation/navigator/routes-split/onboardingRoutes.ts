import {
  AddAuthChannelScreen,
  AddMobileScreen,
  DualOtpScreen,
  FirmDetailsScreen,
  GetStartedScreen,
  GstValidationScreen,
  InviteLoadingScreen,
  LoginScreen,
  OtpScreen,
  TeamMemberAcceptInviteScreen,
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
    value: '/mfa-otp',
    element: DualOtpScreen,
  },
  {
    value: '/add-mfa-channel',
    element: AddAuthChannelScreen,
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
  {
    value: '/team-member-accept-invite',
    element: TeamMemberAcceptInviteScreen,
  },
  {
    value: '/get-started',
    element: GetStartedScreen,
  },
  {
    value: '/gst',
    element: GstValidationScreen,
  },
];

export default onboardingRoutes;
