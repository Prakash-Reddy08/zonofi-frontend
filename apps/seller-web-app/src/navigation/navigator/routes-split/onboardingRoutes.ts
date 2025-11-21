import { lazy } from 'react';

const LoginScreen = lazy(() =>
  import('../../../screens/login-screen').then((m) => ({
    default: m.LoginScreen,
  }))
);

const TeamMemberAcceptInviteScreen = lazy(() =>
  import('../../../screens/OnBoarding/team-member-accept-invite-screen').then(
    (m) => ({
      default: m.TeamMemberAcceptInviteScreen,
    })
  )
);

const onboardingRoutes = [
  {
    value: '/login',
    element: LoginScreen,
    permissions: [],
  },
  {
    value: '/team-member-accept-invite',
    element: TeamMemberAcceptInviteScreen,
    permissions: [],
  },
];

export default onboardingRoutes;
