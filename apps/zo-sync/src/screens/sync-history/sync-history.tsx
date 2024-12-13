import React, { useState } from 'react';
import './sync-history.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png'
import { useSyncHistory } from './hooks/useSyncHistory';
import { AllInclusiveTable } from '@zonofi/sync-components';
import { getSelectedErpType, useAppSelector } from '@zonofi/sync-store';

interface History {
  date: string;
  company: string;
  products: string;
  customers: string;
  vouchers: string;
  status: string;
}

export const Synchistory: React.FC = () => {
  const [syncFrequency, setSyncFrequency] = useState<string>('Todays Sync');
  const ErpSystemCode = useAppSelector(getSelectedErpType);
  const { isPageLoading, listErpHistoryAPIResponse, columns, tableData } =
    useSyncHistory();

  return (
    <div className="masters">
      {ErpSystemCode === 'TALLY' ? (
      <div className="masters_top_sec">
        <div className="tally_logo">
          <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
        </div>
        <div className="tallyconnect_online">
          <ul>
            <li>
              <a href="/">
                <span className="connecticon">connect icon</span>Tally Connected
              </a>
              <span className="pipeline">|</span>
            </li>
            <li>
              <a href="/">
                <span className="onlineicon">
                  <img src={ZO_SVGS.Vector} alt="Online Icon" />
                </span>
                Online
              </a>
            </li>
          </ul>
        </div>
      </div>
      ) : (
        <div className="masters_top_sec">
        <div className="custom_logo">
          <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
          <span>Custom Setup</span>
        </div>
        <div className="tallyconnect_online">
          <ul>
            <li>
              <a href="/">
                <span className="onlineicon">
                  <img src={ZO_SVGS.Vector} alt="Online Icon" />
                </span>
                Online
              </a>
            </li>
          </ul>
        </div>
      </div>
      )}

      <div className="history_list_sec">
        <div className="heading">
          <div className="left">
            {/* <h2>Products</h2> */}
            <p>Sync History</p>
          </div>
          <div className="right">
            <select
              id="syncFrequency"
              value={syncFrequency}
              onChange={(e) => setSyncFrequency(e.target.value)}
            >
              <option value="Todays Sync">Todays Sync</option>
              <option value="Yesterday Sync">Yesterday Sync</option>
            </select>
          </div>
        </div>
        {isPageLoading ? (
          <div className="page-loading-container">
            <div className="loading-spinner" />
          </div>
        ) : (
          <div className="history_list">
            <AllInclusiveTable data={tableData} columns={columns} />
          </div>
        )}
      </div>
    </div>
  );
};
