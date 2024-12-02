import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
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

export const Home = () => {
  const [currScreen, setCurrScreen] = useState<string>('settings');
  const [isCustomSetup, setIsCustomSetup] = useState<boolean>(false);
  const location = useLocation();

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
    const screen = params.get('screen');

    // Check for either tallySyncSetup or customSetup
    setIsCustomSetup(screen === 'customSetup' || screen === 'tallySyncSetup');
  }, [location]);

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
      case 'settings':
        return <Settings />;
      default:
        return <Settings />;
    }
  };

  console.log('workspaceId: ', workspaceId);

  return (
    <div className="home_mainSection">
      <div className="home_sidebar">
        <Sidebar setCurrScreen={setCurrScreen} />
      </div>
      <div className="home_renderscreen">{renderScreen()}</div>
    </div>
  );
};
