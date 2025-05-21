import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Home, Syncfiles, Login } from '../screens';
import './app.scss';
import 'react-toastify/dist/ReactToastify.css';
import CustomInstruction from '../screens/settings/customInstruction';
import { useSyncData } from '../screens/companies/sync-data-tally';
import { useSyncNowCustom } from '../screens/sync-history/sync-data-custom';

const App: React.FC = () => {
  const { SyncData, SyncOrder } = useSyncData();
  const { syncNow, SyncOrderCustom } = useSyncNowCustom();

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

      // Add update-ready event handler
      console.log('Setting up update-ready event handler...');
      // @ts-ignore
      window.electron.onUpdateReady((data) => {
        console.log('Update ready event received:', data);
        // Send apply-update event back to main process
        // @ts-ignore
        window.electron.applyUpdate({
          reactBundlePath: data.reactBundlePath,
          electronCodePath: data.electronCodePath,
        });
        console.log('apply-update event sent to main process');
      });
      console.log('update-ready event handler set up');
    } else {
      console.error('window.electron is not available!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListener();
        // @ts-ignore
        window.electron.removeUpdateReadyListener();
      }
    };
  }, []);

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
      // @ts-ignore4
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerTallySalesOrder();
      }
    };
  }, []);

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
