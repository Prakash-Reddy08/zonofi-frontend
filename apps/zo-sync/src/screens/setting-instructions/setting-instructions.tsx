import React, { useState } from 'react';
import './setting-instructions.scss';
import { useNavigate } from 'react-router-dom';


export const SettingInstructions: React.FC = () => {
  const navigate = useNavigate();
  const [ipAddress, setIpAddress] = useState<string>('http://localhost');
  const [port, setPort] = useState<string>('9000');
  const [syncFrequency, setSyncFrequency] =
    useState<string>('Every 15 Minutes');
  const [syncType, setSyncType] = useState<string>('Automatic Sync');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`
      IP Address: ${ipAddress}
      Port: ${port}
      Sync Frequency: ${syncFrequency}
      Sync Type: ${syncType}
    `);
  };

  const handleNavigation = () => {
    window.open('https://app-prod.zono.digital', '_blank');
  };

  const handleConfiguration = () => {
    navigate('/Settings');
  };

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
