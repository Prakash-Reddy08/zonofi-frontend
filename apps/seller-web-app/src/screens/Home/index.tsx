import React, { Suspense, lazy } from 'react';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { Environment, getConfigValue } from '@zonofi/shared';

const LazyLoadedDistributorHome = lazy(() =>
  import('@zonofi/seller-components').then(({ DistributorHome }) => ({
    default: DistributorHome,
  }))
);
const LazyLoadedCompanyHome = lazy(() =>
  import('@zonofi/seller-components').then(({ CompanyHome }) => ({
    default: CompanyHome,
  }))
);

const LazyLoadedHome = lazy(() =>
  import('@zonofi/seller-components').then(({ Home }) => ({
    default: Home,
  }))
);

const LazyLoadedZonoDigitalHome = lazy(() =>
  import('@zonofi/seller-components').then(({ ZonoDigitalHome }) => ({
    default: ZonoDigitalHome,
  }))
);
export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();
  const podEnv = getConfigValue('ENV');

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {podEnv === Environment.PHARM_CONNECT ? (
        userType === 'distributor' ? (
          <LazyLoadedDistributorHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : podEnv === Environment.ZONO_DIGITAL ? (
        userType === 'distributor' ? (
          <LazyLoadedZonoDigitalHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : (
        <LazyLoadedHome />
      )}
    </Suspense>
  );
};
