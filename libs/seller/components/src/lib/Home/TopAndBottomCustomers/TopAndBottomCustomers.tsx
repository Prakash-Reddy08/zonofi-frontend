import React from 'react';
import './TopAndBottomCustomers.scss';
import { TopCustomers } from './tables/top-customers';
import { BottomCustomers } from './tables/bottom-customers';

export const TopAndBottomCustomers: React.FC = () => {
  return (
    <div className="top-and-bottom-customers-root">
      <TopCustomers />
      <BottomCustomers />
    </div>
  );
};
