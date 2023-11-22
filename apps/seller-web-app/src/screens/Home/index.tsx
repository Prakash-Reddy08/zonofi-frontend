import React, { Suspense, lazy } from 'react';
import { useGetConnectedPOD, useGetLoggedInUserType } from '@zonofi/seller-utilities';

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
)


export const HomeLayout = () => {

  const userType = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();

  return (
    <Suspense fallback={<div>Loading...</div>} >
      {connectedPOD.pod === 'pharmConnect' ? (
        userType === 'distributor' ? (
          <LazyLoadedDistributorHome />
        ) : (
          <LazyLoadedCompanyHome />
        )
      ) : (
        <LazyLoadedHome />
      )}
    </Suspense>
  );
};
