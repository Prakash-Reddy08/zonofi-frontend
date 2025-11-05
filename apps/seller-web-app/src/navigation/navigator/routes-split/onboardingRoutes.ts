import { lazy } from 'react';

const AddAuthChannelScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.AddAuthChannelScreen,
  }))
);
const AddMobileScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.AddMobileScreen,
  }))
);
const DualOtpScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.DualOtpScreen,
  }))
);
const FirmDetailsScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.FirmDetailsScreen,
  }))
);
const GetStartedScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.GetStartedScreen,
  }))
);
const GstValidationScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.GstValidationScreen,
  }))
);
const InviteLoadingScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.InviteLoadingScreen,
  }))
);
const LoginScreen = lazy(() =>
  import('../../../screens/login-screen').then((m) => ({
    default: m.LoginScreen,
  }))
);
const OtpScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.OtpScreen,
  }))
);
const TeamMemberAcceptInviteScreen = lazy(() =>
  import('../../../screens/OnBoarding/team-member-accept-invite-screen').then(
    (m) => ({
      default: m.TeamMemberAcceptInviteScreen,
    })
  )
);
const WorkspaceSuccessScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.WorkspaceSuccessScreen,
  }))
);
const TermsAndPoliciesLayout = lazy(() =>
  import('../../../screens/TermsAndConditions').then((m) => ({
    default: m.TermsAndConditionsLayout,
  }))
);
const OnboardingScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.OnboardingScreen,
  }))
);
const WAInviteAcceptScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.WAInviteAcceptScreen,
  }))
);
const PrincipalInviteScreen = lazy(() =>
  import('../../../screens/onboarding-stack').then((m) => ({
    default: m.PrincipalInviteScreen,
  }))
);
const SignUp = lazy(() =>
  import('../../../screens/SignUp/SignUp').then((m) => ({
    default: m.SignUp,
  }))
);
const PaymentLoader = lazy(() =>
  import('../../../screens/PaymentLoader/PaymentLoader').then((m) => ({
    default: m.PaymentLoader,
  }))
);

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
