import { miscSellerAppRoutes } from './miscSellerAppRoutes';
import { noAuthRoutes } from './no-auth-routes';
import { nonDistrubutorRoutes } from './nonDistributorRoutes';
import { onboardingRoutes } from './onboardingRoutes';
import { settingsRoutes } from './settingsRoutes';

export const publicRoutes = [...noAuthRoutes, ...onboardingRoutes];

export const privateRoutes = [
  ...miscSellerAppRoutes,
  ...nonDistrubutorRoutes,
  ...settingsRoutes,
];
