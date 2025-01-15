import React from 'react';
import './companies.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useCompanies } from './useCompanies';

export const Companies: React.FC = () => {
  const {
    loading,
    isOnline,
    SyncData,
    Syncing,
    fetchCompaniesData,
    Refreshing,
    companiesList,
  } = useCompanies();

  return (
    <div className="companies">
      {loading && (
        <div className="sync-overlay">
          <div className="sync-spinner"></div>
          <p className="sync-message">Tally accounts are syncing...</p>
        </div>
      )}

      {/* Content */}
      <div className="companies_top_sec">
        <div className="tally_logo">
          <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
        </div>
        <div className="tallyconnect_online">
          <ul>
            <li>
              <a href="/">
                <span
                  className={isOnline ? 'connecticon' : 'offconnection'}
                ></span>
                <span>
                  {isOnline ? 'Tally Connected' : 'Tally Disconnected'}
                </span>
              </a>
              <span className="pipeline">|</span>
            </li>
            <li>
              <a href="/">
                <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                  <img
                    src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                    alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                  />
                </span>
                {isOnline ? 'Online' : 'Offline'}
              </a>
            </li>
          </ul>
          <div className="head_right">
            <ul>
              <li className="syncnow">
                <button onClick={SyncData} disabled={Syncing}>
                  {Syncing ? 'Syncing...' : 'Sync Now'}
                </button>
              </li>
              <span className="Refreshpipeline">|</span>
              <li className="refresh">
                <button onClick={fetchCompaniesData}>
                  {Refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="head_left">
        <p>
          The following accounts are fetched from Tally. You can sync them to
          keep updated.
        </p>
      </div>

      {/* Companies List */}
      <div className="companies_list">
        <ul>
          {companiesList.length > 0 ? (
            companiesList.map((company) => (
              <li
                key={company.id}
                className={`company-item ${
                  company.status === 'Connected' ? 'connected' : 'disconnected'
                }`}
              >
                <div className="item_left_sec">
                  <div className="name">
                    {/* <input
                      type="checkbox"
                      id={company.id}
                      className="custom-checkbox"
                      checked={selectedCompanies.includes(company.id)}
                      onChange={() => {
                        const isSelected = selectedCompanies.includes(
                          company.id
                        );
                        setSelectedCompanies((prevSelected) =>
                          isSelected
                            ? prevSelected.filter((id) => id !== company.id)
                            : [...prevSelected, company.id]
                        );
                      }}
                    /> */}
                    {/* <label htmlFor={company.id} className="custom-label"> */}
                    <span>{company.id}</span>
                    {/* </label> */}
                  </div>
                  <div className="title">
                    <h2>{company.name}</h2>
                  </div>
                </div>
                <div className="status_sec">
                  <span className="statusicon">.</span>
                  {company.status}
                </div>
              </li>
            ))
          ) : (
            <table>
              <tr>
                <td className="nocompany_found" colSpan={5}>
                  <span className="icon">
                    <img src={ZO_SVGS.CompanyDark} alt="No Company" />
                  </span>
                  No Companies Found
                </td>
              </tr>
            </table>
          )}
        </ul>
      </div>
    </div>
  );
};
