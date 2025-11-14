import {
  dispatch,
  getWorkspaceId,
  useAppSelector,
  logOut,
  useGetErpColumnMappingMutation,
} from '@zonofi/sync-store';
import React, { useState } from 'react';
import './customInstruction.scss';
import { ZO_SVGS } from '../../assets/svg';
import { useNavigate } from 'react-router-dom';

const CustomInstruction = () => {
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [isLedgerMapped, setIsLedgerMapped] = useState(false);
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [isCfaMapped, setIsCfaMapped] = useState(false);
  const [isDivisionMapped, setIsDivisionMapped] = useState(false);
  const [isTrialBalanceMapped, setIsTrialBalanceMapped] = useState(false);
  const [isOrderInboundMapped, setIsOrderInboundMapped] = useState(false);
  const [isDispatchInboundMapped, setisDispatchInboundMapped] = useState(false);
  const [isAllMapped, setIsAllMapped] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const appUrl =
    process.env.NX_APP_ENV === 'PROD'
      ? 'https://app-prod.zono.digital/'
      : 'https://app-qa.zono.digital/';

  const onLogout = () => {
    dispatch(logOut());
    // @ts-ignore
    window.electron?.getPreferences()?.then((pref) => {
      console.log('Preferences Response:', pref);
      // @ts-ignore
      window.electron
        .setPreferences({
          ...pref,
          userData: undefined,
        })
        .then((res) => {
          console.log('Preferences updated on logout:', res);
          navigate('/');
        })
        .catch((err) => {
          console.error('Error updating preferences on logout:', err);
        });
    });
  };

  const navigate = useNavigate();

  const handleGoToWebApp = () => {
    const url =
      process.env.NX_APP_ENV === 'PROD'
        ? 'https://app-prod.zono.digital/'
        : 'https://app-qa.zono.digital/';
    window.open(url, '_blank');
  };

  const handleNavigation = () => {
    navigate('/home?screen=settings');
  };

  const handleCheckConfiguration = () => {
    setShowError(false);
    setIsLoading(true);
    const masters = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'LEDGER_DETAILS',
      'INVOICE_INBOUND',
      'PRICE_LIST',
      'CFA_MASTER',
      'DIVISION_MASTER',
      'TRIALBALANCE_MASTER',
      'ORDER_INBOUND',
      'DISPATCH_INBOUND',
    ];

    Promise.all(
      masters.map((master) =>
        erpColumnMapping({
          params: {
            master,
            workspaceId,
          },
        }).unwrap()
      )
    )
      .then((responses) => {
        responses.forEach((response, index) => {
          const master = masters[index];
          const isMapped = response?.isMapped === true;

          switch (master) {
            case 'CUSTOMER_MASTER':
              setIsCustomerMapped(isMapped);
              break;
            case 'PRODUCT_MASTER':
              setIsProductMapped(isMapped);
              break;
            case 'LEDGER_DETAILS':
              setIsLedgerMapped(isMapped);
              break;
            case 'INVOICE_INBOUND':
              setIsInvoiceMapped(isMapped);
              break;
            case 'PRICE_LIST':
              setIsPriceListMapped(isMapped);
              break;
            case 'CFA_MASTER':
              setIsCfaMapped(isMapped);
              break;
            case 'DIVISION_MASTER':
              setIsDivisionMapped(isMapped);
              break;
            case 'TRIALBALANCE_MASTER':
              setIsTrialBalanceMapped(isMapped);
              break;
            case 'ORDER_INBOUND':
              setIsOrderInboundMapped(isMapped);
              break;
            case 'DISPATCH_INBOUND':
              setisDispatchInboundMapped(isMapped);
              break;
            default:
              break;
          }
        });

        const allMapped = responses.every(
          (response) => response?.isMapped === true
        );
        setIsAllMapped(allMapped);
        setShowError(!allMapped);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching column mappings:', error);
        setIsLoading(false);
        setShowError(true);
      });
  };

  const isAnyMasterMapped =
    isCustomerMapped ||
    isProductMapped ||
    isLedgerMapped ||
    isInvoiceMapped ||
    isPriceListMapped ||
    isCfaMapped ||
    isDivisionMapped ||
    isTrialBalanceMapped ||
    isOrderInboundMapped ||
    isDispatchInboundMapped;

  return (
    <div className="instrutionMain">
      <div className="instructionCenter">
        <div className="back_arrow" onClick={onLogout}>
          <img src={ZO_SVGS.backArrow} />
        </div>

        <div className="instructions">
          {isLoading ? (
            <div className="loading-container">
              <img
                src={ZO_SVGS.Loading}
                alt="Loading..."
                className="loading-icon"
              />
            </div>
          ) : isAnyMasterMapped ? (
            <div className="masterMappingStatus">
              <img
                width={80}
                height={80}
                src={ZO_SVGS.success_Tick}
                alt="Success"
                className="loading-icon"
              />
              <h3>Success</h3>
              <h3>
                Configurations are now available! You can now proceed with
                custom setup.
              </h3>
              <button
                type="button"
                className="letsGoButton"
                onClick={handleNavigation}
              >
                Ok, Let's Go
              </button>
            </div>
          ) : (
            <div className="instTop">
              <div className="setting_top_sec">
                <h2>ZoSync Custom Setup</h2>
                <p>Sync your data files with the ZoTok platform.</p>
              </div>
              <div className="inst_steps">
                <h3>Step-by-Step Instructions:</h3>
                <h5>Step 1:</h5>
                <p>
                  Go to the web app:{' '}
                  <a href={appUrl} target="_blank" rel="noopener noreferrer">
                    {appUrl}
                  </a>{' '}
                  and configure column mapping settings.
                  <br />
                  Location: Setting / Import / ERP Data Sync / New Data Sync
                </p>
                <h5>Step 2: Upload the following Master files</h5>
                <ul>
                  <li>Customers</li>
                  <li>Products</li>
                  <li>Ledger</li>
                  <li>Price Lists</li>
                  <li>Invoices</li>
                  <li>CFA</li>
                  <li>Divisions</li>
                  <li>Trial Balance</li>
                  <li>Order_Inbound</li>
                  <li>Dipatch_Inbound</li>
                </ul>
                <h5>Step 3:</h5>
                <p>
                  Once configuration is complete, return to this screen and
                  click on "refresh configuration".
                </p>
              </div>
            </div>
          )}

          <div className="btn_sec">
            <button
              type="button"
              className="goToWebApp"
              onClick={handleGoToWebApp}
            >
              Go to Web App
              <img src={ZO_SVGS.ExternalLink} alt="ExternalLink" />
            </button>
            <button
              type="button"
              className="checkConfiguration"
              onClick={handleCheckConfiguration}
              disabled={isLoading}
            >
              Refresh Configuration
            </button>
            {showError && !isLoading && (
              <span className="error-message">No column mapping found.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomInstruction;
