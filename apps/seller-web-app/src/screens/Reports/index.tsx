import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import Header from './sections/header';
import './reports.scss';
import OrderCardSection from './sections/order-card-section';
import TableSection from './sections/table-section';

export const ReportsLayout = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="report">
      <Header />
      <OrderCardSection />
      <TableSection />
    </div>
  );
};
