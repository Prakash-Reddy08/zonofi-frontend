import React from 'react';
import './TopAndBottomCustomers.scss';
import { TopCustomers } from './tables/top-customers';
import { BottomCustomers } from './tables/bottom-customers';

export const TopAndBottomCustomers: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  return (
    <div className="top-and-bottom-customers-root">
      <TopCustomers startDate={startDate} endDate={endDate} />
      <BottomCustomers startDate={startDate} endDate={endDate} />
    </div>
  );
};
