import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from '../sidebar/sidebar';
import { Companies } from '../companies/companies';
import { Settings } from '../settings/settings';
import { Products } from '../products/products';
import { Customers } from '../customers/customers';
import { Synchistory } from '../sync-history/sync-history';
import { Invoices } from '../invoices/invoices';
import { Ledger } from '../ledgers/ledger';
import { TrialBalance } from '../trialBalance/trialBalance';
import { OrderInbound } from '../orderInbound/orderInbound';
import { PriceList } from '../pricelist/pricelist';
import { SalesOrder } from '../sales-order/salesOrder';
import { getSelectedErpType, useAppSelector } from '@zonofi/sync-store';

import { Vouchers } from '../vouchers/vouchers';
import { SettingInstructions } from '../setting-instructions/setting-instructions';
import './home.scss';

export const Home: React.FC = () => {
  const [pref, setPref] = useState<any>(null);
  const [currScreen, setCurrScreen] = useState<string>('companies');
  // const erpSystemCode = useAppSelector(getSelectedErpType);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const erpSystemCode = params.get('screen') || 'companies';
    setCurrScreen(erpSystemCode);
  }, [location]);

  useEffect(() => {
    (async () => {
      // @ts-ignore
      const result = await window?.electron?.getPreferences();
      setPref(result);
    })();
  }, []);

  const handleScreenChange = (screen: string) => {
    setCurrScreen(screen);
    navigate(`/home?screen=${screen}`);
  };

  const renderScreen = () => {
    if (pref?.userData?.selectedErpType === 'CUSTOM') {
      switch (currScreen) {
        case 'syncHistory':
          return <Synchistory />;
        case 'products':
          return <Products />;
        case 'customers':
          return <Customers />;
        case 'vouchers':
          return <Vouchers />;
        case 'settings':
          return <SettingInstructions />;
        case 'invoices':
          return <Invoices />;
        case 'ledgers':
          return <Ledger />;
        case 'trialBalance':
          return <TrialBalance />;
        case 'orderInbound':
          return <OrderInbound />;
        case 'pricelist':
          return <PriceList />;
        case 'salesOrders':
          return <SalesOrder />;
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
      case 'settings':
        return <Settings />;
      case 'invoices':
        return <Invoices />;
      case 'ledgers':
        return <Ledger />;
      case 'trialBalance':
        return <TrialBalance />;
      case 'orderInbound':
        return <OrderInbound />;
      case 'pricelist':
        return <PriceList />;
      case 'salesOrders':
        return <SalesOrder />;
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
