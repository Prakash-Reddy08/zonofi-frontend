import React from 'react';
import './sales-team-screen.scss';
import { Header } from './section/header';
import { SalesManagementTabs } from './section/sales-management-tabs';

export const SalesTeamScreen = () => {
  return (
    <div className="sales-detal-screen">
      <Header />
      <SalesManagementTabs />
    </div>
  );
};
