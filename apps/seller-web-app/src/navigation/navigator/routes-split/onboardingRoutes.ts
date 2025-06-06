import { SignUpNow } from '@zonofi/seller-sign-up-stack';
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
  TermsAndConditionsLayout as TermsAndPoliciesLayout,
  OnboardingScreen,
  WAInviteAcceptScreen,
  PrincipalInviteScreen,
  SignUp,
  PaymentLoader,
} from '../../../screens';

const onboardingRoutes = [
  {
    value: '/onboarding',
    element: OnboardingScreen,
    // element: InviteLoadingScreen,
    permissions: [],
  },
  {
    value: '/wa-invite',
    element: WAInviteAcceptScreen,
    permissions: [],
  },
  {
    value: '/login',
    element: SignUp,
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
  {
    value: '/signup',
    element: SignUp,
    permissions: [],
  },
  {
    value: '/signup/onboard',
    element: PaymentLoader,
    permissions: [],
  },
];

export default onboardingRoutes;
