import { CompanyHome, DistributorHome } from '@zonofi/seller-components';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import React from 'react';

export const HomeLayout = () => {
  const userType = useGetLoggedInUserType();
  return userType === 'distributor' ? <DistributorHome /> : <CompanyHome />;
};
