import {
  AddAuthChannelScreen,
  AddMobileScreen,
  DualOtpScreen,
  FirmDetailsScreen,
  GetStartedScreen,
  GstValidationScreen,
  LoginScreen,
  OtpScreen,
  TeamMemberAcceptInviteScreen,
  WorkspaceSuccessScreen,
  TermsAndConditionsLayout as TermsAndPoliciesLayout,
  OnboardingScreen,
  WAInviteAcceptScreen,
  PrincipalInviteScreen,
} from '../../../screens';

const onboardingRoutes = [
  {
    value: '/onboarding',
    element: OnboardingScreen,
    permissions: [],
  },
  {
    value: '/wa-invite',
    element: WAInviteAcceptScreen,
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
    value: '/principal-invite',
    element: PrincipalInviteScreen,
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
    value: '/terms-and-policies',
    element: TermsAndPoliciesLayout,
    permissions: [],
  },
];

export default onboardingRoutes;
