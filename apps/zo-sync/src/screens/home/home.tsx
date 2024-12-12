import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from '../sidebar/sidebar';
import { Companies } from '../companies/companies';
import './home.scss';
import { Settings } from '../settings/settings';
import { Products } from '../products/products';
import { Customers } from '../customers/customers';
import { Synchistory } from '../sync-history/sync-history';
import { Invoices } from '../invoices/invoices';
import { Ledger } from '../ledgers/ledger';
import {
  getSelectedErpType,
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

import { Vouchers } from "../vouchers/vouchers";
import { SettingInstructions } from '../setting-instructions/setting-instructions';

export const Home: React.FC = () => {
  const [currScreen, setCurrScreen] = useState<string>('settings');
  const erpSystemCode = useAppSelector(getSelectedErpType); // Get the ERP system code
  const location = useLocation();
  const navigate = useNavigate();

  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const erpSystemCode = params.get('screen') || 'settings';
    setCurrScreen(erpSystemCode);
  }, [location]);

  const handleScreenChange = (erpSystemCode: string) => {
    setCurrScreen(erpSystemCode);
    navigate(`/home?screen=${erpSystemCode}`);
  };

  const renderScreen = () => {
    if (erpSystemCode === 'CUSTOM') {
      switch (currScreen) {
        case 'companies':
          return <Companies />;
        case 'syncHistory':
          return <Synchistory />;
        case 'products':
          return <Products />;
        case 'customers':
          return <Customers />;
        case 'vouchers':
          return <Vouchers />;
        default:
          return <SettingInstructions />;
      }
    }

    switch (currScreen) {
      case 'companies':
        return <Companies />;
      case 'syncHistory':
        return <Synchistory />;
      case 'products':
        return <Products />;
      case 'customers':
        return <Customers />;
      case 'vouchers':
        return <Vouchers />;
      case 'invoices':
        return <Invoices/>;
      case 'ledgers':
        return <Ledger/>;  
      default:
        return <Settings />;
    }
  };

  return (
    <div className="home_mainSection">
      <div className="home_sidebar">
        <Sidebar setCurrScreen={handleScreenChange} />
      </div>
      <div className="home_renderscreen">{renderScreen()}</div>
    </div>
  );
};
