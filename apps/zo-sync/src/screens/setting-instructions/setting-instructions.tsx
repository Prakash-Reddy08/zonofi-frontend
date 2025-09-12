import React from 'react';
import { useNavigate } from 'react-router-dom';
import './setting-instructions.scss';
import { getSettingsPreference, useAppSelector } from '@zonofi/sync-store';
import { Settings } from '../settings/settings';

export const SettingInstructions: React.FC = () => {
  const navigate = useNavigate();
  const columnMappingCompleted = useAppSelector(getSettingsPreference);
  const appUrl =
    process.env.NX_APP_ENV === 'PROD'
      ? 'https://app-prod.zono.digital/'
      : 'https://app-qa.zono.digital/';

  const handleNavigation = () => {
    window.open(appUrl, '_blank');
  };

  const handleConfiguration = () => {
    navigate('/home?screen=settings');
  };

  if (true) {
    return <Settings />;
  }

  return (
    <div className="settings">
      <div className="setting_top_sec">
        <h2>Settings</h2>
        <p>
          Choose a folder on your system to sync files, set frequency and type
          of sync.
        </p>
      </div>
      <div className="instructions">
        <div className="errormsg">
          Column mapping configuration is not set up for your account! To
          proceed with file synchronization, complete the required setup in the
          web app.
        </div>
        <div className="inst_steps">
          <h3>Step-by-Step Instructions:</h3>
          <h5>Step 1:</h5>
          <p>
            Go to the web app:{' '}
            <a href="https://app-prod.zono.digital" target="_blank">
              https://app-prod.zono.digital/
            </a>
            {''}
            and configure column mapping settings.
            <br />
            Location: Setting / Import / ERP Data Sync / New Data Sync
          </p>

          <h5>Step 2: Upload the following Master files</h5>
          <ul>
            <li>Customers</li>
            <li>Products</li>
            <li>Ledger</li>
          </ul>
          <h5>Step 3:</h5>
          <p>
            Once configuration is complete, return to this extension to start
            syncing files from the selected local folder.
          </p>
          <div className="btn_sec">
            <button
              type="button"
              className="goToWebApp"
              onClick={handleNavigation}
            >
              Go to Web App
            </button>
            <button
              type="button"
              className="checkConfiguration"
              onClick={handleConfiguration}
            >
              Check Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
