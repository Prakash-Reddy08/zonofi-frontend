import {
  AddMobileScreen,
  FirmDetailsScreen,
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
];

export default onboardingRoutes;
