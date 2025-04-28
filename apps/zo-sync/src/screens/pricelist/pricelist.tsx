import React from 'react';
import './pricelist.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { usePricelist } from '../pricelist/usepricelist';
import Pagination from '../helper/pagination';
import { ListErpUploadsStatus } from '@zonofi/sync-store';
// import { PriceListAssignedCustomerList } from '@zonofi/sync-components';

interface Customer {
  customerId: string;
  customerName: string;
}

interface PriceList {
  priceListName: string;
  code: string;
  sku: string;
  productTitle: string;
  price: string;
  priceWithMargin: string;
  customers: Customer[];
  mappingStatus: ListErpUploadsStatus;
  status: ListErpUploadsStatus;
}

export const PriceList: React.FC = () => {
  const {
    erpSystemCode,
    isOnline,
    filteredLedgerRecords,
    selectedId,
    onDropdownClick,
    handleDropdownChange,
    loading,
    dropdownOptions,
    currentPage,
    totalPages,
    setCurrentPage,
    getStatusTag,
    config,
  } = usePricelist();

  return (
    <div className="masters">
      {erpSystemCode === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span
                    className={
                      config?.isTallyConnected ? 'connecticon' : 'offconnection'
                    }
                  ></span>
                  <span>
                    {config?.isTallyConnected
                      ? 'Tally Connected'
                      : 'Tally Disconnected'}
                  </span>
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a>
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
                <a>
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

      <div className="ledger_list_sec">
        <div className="heading">
          <div className="left">
            <p>{filteredLedgerRecords.length} PriceList Found</p>
          </div>
          <div className="ledger-head-right-section">
            <div className="right">
              <select
                id="syncFrequency"
                value={selectedId}
                onClick={onDropdownClick}
                onChange={handleDropdownChange}
                style={{
                  backgroundImage: ZO_SVGS.ArrowDown,
                }}
              >
                {loading ? (
                  <option value="Loading">Loading...</option>
                ) : dropdownOptions.length > 0 ? (
                  dropdownOptions.map((option, index) => (
                    <option key={index} value={option.id}>
                      {`${option.fileName}`}
                    </option>
                  ))
                ) : (
                  <option value="No options">No options available</option>
                )}
              </select>
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </div>
        </div>

        <div className="ledger_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Price List Name</th>
                <th>Code</th>
                <th>SKU</th>
                <th>Product Title</th>
                <th>Price</th>
                <th>Price with Margin</th>
                {/* <th>Customers</th> */}
                <th>Mapping Status</th>
                <th>Task Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              ) : filteredLedgerRecords.length > 0 ? (
                (() => {
                  let serialNumber = 0;
                  return filteredLedgerRecords.map(
                    (pricelist, index, array) => {
                      const isFirstOccurrence =
                        index === 0 ||
                        pricelist.priceListName !==
                          array[index - 1].priceListName ||
                        pricelist.code !== array[index - 1].code ||
                        pricelist.mappingStatus !==
                          array[index - 1].mappingStatus ||
                        pricelist.status !== array[index - 1].status;

                      if (isFirstOccurrence) {
                        serialNumber++;
                      }
                      return (
                        <tr key={`${pricelist.priceListName}-${index}`}>
                          <td style={{ paddingLeft: '20px' }}>
                            {isFirstOccurrence ? serialNumber : ''}
                          </td>
                          <td>
                            {isFirstOccurrence ? pricelist.priceListName : ''}
                          </td>
                          <td style={{ fontWeight: 600 }}>
                            {isFirstOccurrence ? pricelist.code : ''}
                          </td>
                          <td>{pricelist.sku}</td>
                          <td>{pricelist.productTitle}</td>
                          <td>{pricelist.price}</td>
                          <td>{pricelist.priceWithMargin}</td>
                          <td>
                            {isFirstOccurrence
                              ? getStatusTag(pricelist.mappingStatus)
                              : ''}
                          </td>
                          <td>
                            {isFirstOccurrence
                              ? getStatusTag(pricelist.status)
                              : ''}
                          </td>
                        </tr>
                      );
                    }
                  );
                })()
              ) : (
                <tr>
                  <td className="noledger_found" colSpan={8}>
                    <span className="icon">
                      <img
                        width={30}
                        src={ZO_SVGS.LedgerDark}
                        alt="No Ledgers"
                      />
                    </span>
                    <p>No Price List Found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* <PriceListAssignedCustomerList
          open={customersListDrawer?.open}
          onClose={() =>
            setCustomersListDrawer({
              open: false,
              customerList: [],
            })
          }
          customerList={customersListDrawer?.customerList}
          headingText="View Customers"
        /> */}
    </div>
  );
};
