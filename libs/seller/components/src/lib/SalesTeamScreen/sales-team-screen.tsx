import React from 'react';
import './sales-team-screen.scss';
import { Header } from './section/header';
import { SalesManagementTabs } from './section/sales-management-tabs';

export const SalesTeamScreen = () => {
  return (
    <div className="sales-detail-screen">
      <Header />
      <SalesManagementTabs />
    </div>
  );
};
