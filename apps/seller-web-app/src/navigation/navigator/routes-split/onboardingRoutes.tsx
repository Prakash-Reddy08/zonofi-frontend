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

export const onboardingRoutes = [
  {
    path: '/login',
    element: <LoginScreen />,
    permissions: [],
  },
  {
    path: '/team-member-accept-invite',
    element: <TeamMemberAcceptInviteScreen />,
    permissions: [],
  },
];
