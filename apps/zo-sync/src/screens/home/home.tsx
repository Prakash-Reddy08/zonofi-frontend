import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from '../sidebar/sidebar';
import { Companies } from '../companies/companies';
import './home.scss';
import { Settings } from '../settings/settings';
import { Products } from '../products/products';
import { Customers } from '../customers/customers';
import { Synchistory } from '../sync-history/sync-history';
import {
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

import { Vouchers } from "../vouchers/vouchers"
export const Home = () => {
  const [currScreen, setCurrScreen] = useState<string>('settings');
  const [isCustomSetup, setIsCustomSetup] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();

  const workspaceId = useAppSelector(getWorkspaceId);
  const [listHistory, listHistoryResponse] = useListErpUploadsMutation();
  useEffect(() => {
    listHistory({
      workspaceId: workspaceId,
      params: {
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const screen = params.get('screen') || 'settings';

    setCurrScreen(screen);
    setIsCustomSetup(screen === 'customSetup' || screen === 'tallySyncSetup');
  }, [location]);

  const handleScreenChange = (screen: string) => {
    setCurrScreen(screen);
    navigate(`/home?screen=${screen}`);
  };

  const renderScreen = () => {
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
        return <Settings />;
    }
  };

  console.log('workspaceId: ', workspaceId);

  return (
    <div className="home_mainSection">
      <div className="home_sidebar">
        <Sidebar setCurrScreen={handleScreenChange} />
      </div>
      <div className="home_renderscreen">{renderScreen()}</div>
    </div>
  );
};
