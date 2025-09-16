import React from 'react';
import './products.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import Pagination from '../helper/pagination';
import { useNavigate } from 'react-router-dom';
import { ListErpUploadsStatus } from '@zonofi/sync-store';
import Popup from 'reactjs-popup';
import { getStatusTag } from '../status-tag/status-tag';
import { useProducts } from '../../hooks/useProducts';

interface Product {
  sku: string;
  name: string;
  company: string;
  sellerprice: string;
  status: ListErpUploadsStatus;
}

export const Products = () => {
  const navigate = useNavigate();
  const {
    config,
    erpSystemCode,
    isOnline,
    isProductMapped,
    loading,
    selectedId,
    dropdownOptions,
    tempStatusFilter,
    filteredProductRecords,
    currentPage,
    totalPages,
    popupRef,
    setTempStatusFilter,
    applyFilter,
    clearFilter,
    onDropdownClick,
    handleDropdownChange,
    setCurrentPage,
  } = useProducts();

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  return !isProductMapped ? (
    <div className="top_notMapped">
      <h2>Products</h2>
      <div className="customerNotMapped">
        <div className="icon_notMapped">
          <img src={ZO_SVGS.product_notMapped} />
        </div>
        <div className="notMapped_text">
          <h2>Product Masters Setup Pending</h2>
          <h3>It seems you haven’t provided column mapping for Products.</h3>
          <h3>
            Go to{' '}
            <span
              onClick={handleNavigation}
              style={{
                color: '#32A7E8',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Settings Column Mapping
            </span>{' '}
            to set it up.
          </h3>
        </div>
      </div>
    </div>
  ) : (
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

      <div className="product_list_sec">
        <div className="heading">
          <div className="left">
            <p>{filteredProductRecords.length} Products Found</p>
          </div>
          <div className="product-head-right-section">
            <div className="filter">
              <Popup
                ref={popupRef}
                trigger={
                  <div className="icons">
                    <img
                      width={50}
                      height={30}
                      src={ZO_SVGS.FilterNew}
                      alt="Filter Icon"
                    />
                  </div>
                }
                position="bottom right"
                closeOnDocumentClick
                on="click"
                arrow={false}
                contentStyle={{
                  borderRadius: '10px',
                  padding: '15px',
                  width: '250px',
                  boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
                }}
              >
                <div className="popupfilter">
                  <div className="popup-header">
                    <span className="filter-title">FILTERS</span>
                    <span className="clear-filters" onClick={clearFilter}>
                      Clear Filter
                    </span>
                  </div>

                  <div className="popup-content">
                    <label>
                      <input
                        type="radio"
                        value="successful"
                        checked={tempStatusFilter === 'successful'}
                        onChange={() => setTempStatusFilter('successful')}
                      />
                      Successful
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="failed"
                        checked={tempStatusFilter === 'failed'}
                        onChange={() => setTempStatusFilter('failed')}
                      />
                      Failed
                    </label>
                  </div>
                  <div className="popup-footer">
                    <button className="apply-filters-btn" onClick={applyFilter}>
                      Apply Filter
                    </button>
                  </div>
                </div>
              </Popup>
            </div>
            <div className="right">
              <select
                id="syncFrequency"
                value={selectedId}
                onClick={onDropdownClick}
                onChange={(e) => handleDropdownChange(e.target.value)}
                style={{
                  backgroundImage: ZO_SVGS.ArrowDown,
                }}
              >
                {dropdownOptions.length > 0 ? (
                  dropdownOptions.map((option, index) => (
                    <option key={index} value={option.id}>
                      {`${option.fileName}`}
                    </option>
                  ))
                ) : (
                  <option value="Loading">Loading...</option>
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
        <div className="product_list">
          <table>
            <thead>
              <tr>
                <th style={{ paddingLeft: '20px' }}>S.No</th>
                <th>Product Name</th>
                <th>SKU</th>
                <th>Seller Price</th>
                <th>Status</th>
              </tr>
            </thead>

            {loading && (
              <tbody>
                <tr>
                  <td colSpan={5}>
                    <div className="page-loading-container">
                      <div className="loading-spinner"></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            )}

            {!loading && filteredProductRecords.length > 0 && (
              <tbody>
                {filteredProductRecords.map((product, index) => (
                  <tr key={product.sku}>
                    <td style={{ paddingLeft: '20px' }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                    <td>{product.sku}</td>
                    <td>{product.sellerprice}</td>
                    <td>{getStatusTag(product.status)}</td>
                  </tr>
                ))}
              </tbody>
            )}

            {!loading && filteredProductRecords.length === 0 && (
              <tbody>
                <tr>
                  <td className="noproduct_found" colSpan={5}>
                    <span className="icon">
                      <img src={ZO_SVGS.NoProductIcon} alt="No Products" />
                    </span>
                    No products found
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
