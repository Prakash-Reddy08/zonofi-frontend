import React, { Suspense, lazy, useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';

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

export const HomeLayout = () => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;
  const userType = useGetLoggedInUserType();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      {userType === 'distributor' ? (
        <LazyLoadedDistributorHome />
      ) : (
        <LazyLoadedCompanyHome />
      )}
    </Suspense>
  );
};
