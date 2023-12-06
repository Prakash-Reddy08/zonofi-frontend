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
  TermsAndConditionsLayout,
} from '../../../screens';

const onboardingRoutes = [
  {
    value: '/onboarding',
    element: InviteLoadingScreen,
    permissions: [],
  },
  {
    value: '/login',
    element: LoginScreen,
    permissions: [],
  },
  {
    value: '/mfa-otp',
    element: DualOtpScreen,
    permissions: [],
  },
  {
    value: '/add-mfa-channel',
    element: AddAuthChannelScreen,
    permissions: [],
  },
  {
    value: '/otp',
    element: OtpScreen,
    permissions: [],
  },
  {
    value: '/addMobile',
    element: AddMobileScreen,
    permissions: [],
  },
  {
    value: '/firmDetails',
    element: FirmDetailsScreen,
    permissions: [],
  },
  {
    value: '/workspaceSuccess',
    element: WorkspaceSuccessScreen,
    permissions: [],
  },
  {
    value: '/team-member-accept-invite',
    element: TeamMemberAcceptInviteScreen,
    permissions: [],
  },
  {
    value: '/get-started',
    element: GetStartedScreen,
    permissions: [],
  },
  {
    value: '/gst',
    element: GstValidationScreen,
    permissions: [],
  },
  {
    value: '/terms-and-conditions',
    element: TermsAndConditionsLayout,
    permissions: [],
  },
];

export default onboardingRoutes;
