import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, Syncfiles, Login } from '../screens';
import './app.scss';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import CustomInstruction from '../screens/settings/customInstruction';
import { useSyncData } from '../screens/companies/sync-data-tally';
import { useSyncOrderData } from '../screens/companies/sync-data-tally';
import { useSyncNowCustom } from '../screens/sync-history/sync-data-custom';
import { useSyncOrderCustom } from '../screens/sync-history/sync-data-custom';

const App: React.FC = () => {
  const { SyncData } = useSyncData();

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.onSyncData(SyncData);
      console.log(
        'IST Time:',
        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      );
    } else {
      console.error('window.electron is not available!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListener();
      }
    };
  }, []);

  const { SyncOrder } = useSyncOrderData();

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available for tally sales order');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.removeSyncDataListenerTallySalesOrder();
      // @ts-ignore
      window.electron.onTallySalesOrderSync(SyncOrder);
      console.log(
        'IST Time:',
        new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
      );
    } else {
      console.error('window.electron is not available for tally sales order!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerTallySalesOrder();
      }
    };
  }, []);

  const { syncNow } = useSyncNowCustom();

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.removeSyncDataListenerSyncNow();
      // @ts-ignore
      window.electron.onSyncNow(syncNow);
    } else {
      console.error('window.electron is not available!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerSyncNow();
      }
    };
  }, []);

  const { SyncOrderCustom } = useSyncOrderCustom();

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available for custom sales order');
      console.log('electron called ', Math.random());

      // @ts-ignore
      window.electron.removeSyncDataListenerCustomSalesOrder();

      // @ts-ignore
      window.electron.onCustomSalesOrderSync(SyncOrderCustom);
    } else {
      console.error('window.electron is not available for custom sales order!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerCustomSalesOrder();
      }
    };
  }, []);

  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/syncfile" element={<Syncfiles />} />
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login />} />
        <Route path="/CustomInstruction" element={<CustomInstruction />} />
      </Routes>
    </>
  );
};

export default App;
