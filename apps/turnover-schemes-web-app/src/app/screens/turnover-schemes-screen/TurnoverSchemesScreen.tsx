import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  ThemeContext,
  LinearGradientCard,
  CFA_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  SHARED_SVGS,
} from '@zonofi/shared';
import { TurnoverSchemesList } from './components/TurnoverSchemesList';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  TurnoverCustomers,
  TurnoverPendingInvoices,
  TurnoverInvoices,
} from '@zonofi/commerce-schemes-stack';
import './turnover-schemes-screen.scss';
import {
  useAppSelector,
  getWorkspaceId,
  getTurnoverInvoiceSuccessModal,
  dispatch,
  clearAppliedFilter,
  getActionToastData,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { MultiToast } from '@zonofi/seller-design-system';
import { ZoToast } from '@zonofi/zo-components';

type ChipFilterType = 'pending-invoices' | 'invoices' | 'schemes' | 'customers';

export const TurnoverSchemesScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const location = useLocation();
  const navigate = useNavigate();
  const successModal = useAppSelector(getTurnoverInvoiceSuccessModal);

  const actionToastData = useAppSelector(getActionToastData);

  const [toast, setToast] = useState<{
    toastMessage: string;
    displayToast: boolean;
  }>({
    toastMessage: '',
    displayToast: false,
  });

  const selectedChipFilter = useMemo<ChipFilterType>(() => {
    const path = location.pathname;
    const searchParams = new URLSearchParams(location.search);
    const type = searchParams.get('type');

    if (path.includes('/invoices')) {
      if (type === 'invoices') {
        return 'invoices';
      }
      return 'pending-invoices';
    } else if (path.includes('/customers')) {
      return 'customers';
    }
    return 'schemes';
  }, [location.pathname, location.search]);

  const handleFilterChange = (filter: ChipFilterType) => {
    dispatch(clearAppliedFilter());
    switch (filter) {
      case 'pending-invoices':
        navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES);
        break;
      case 'invoices':
        navigate(
          `${CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES}?type=invoices`
        );
        break;
      case 'schemes':
        navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST);
        break;
      case 'customers':
        navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS);
        break;
    }
  };

  const handleTabChange = (tab: number) => {
    if (tab === 0) {
      navigate(CFA_COMMERCE_APP_ROUTES.SCHEMES_LIST);
    }
  };

  const renderContent = () => {
    switch (selectedChipFilter) {
      case 'pending-invoices':
        return (
          <TurnoverPendingInvoices
            selectedFilter={selectedChipFilter}
            onFilterChange={handleFilterChange}
          />
        );
      case 'invoices':
        return (
          <TurnoverInvoices
            selectedFilter={selectedChipFilter}
            onFilterChange={handleFilterChange}
          />
        );
      case 'schemes':
        return (
          <TurnoverSchemesList
            selectedFilter={selectedChipFilter}
            onFilterChange={handleFilterChange}
            setZoToast={setToast}
          />
        );
      case 'customers':
        return (
          <TurnoverCustomers
            selectedFilter={selectedChipFilter}
            onFilterChange={handleFilterChange}
          />
        );
      default:
        return (
          <TurnoverPendingInvoices
            selectedFilter={selectedChipFilter}
            onFilterChange={handleFilterChange}
          />
        );
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          flex: 1,
        }}
      >
        <div className="schemes-header">
          <div
            className="schemes-tab"
            onClick={() => handleTabChange(0)}
            style={{ cursor: 'pointer' }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: '#626F86',
              }}
            >
              Schemes
            </span>
          </div>
          <div
            className="schemes-tab"
            style={{
              borderBottom: '2px solid #2C9AD9',
              cursor: 'pointer',
            }}
          >
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '16px',
                color: '#2C9AD9',
              }}
            >
              Turnover Schemes
            </span>
          </div>
        </div>
        <LinearGradientCard
          colors={Object.values(theme.table.linearGradient)}
          cardStyle={{
            borderRadius: 4,
            overflow: 'hidden',
            flex: 1,
            margin: 8,
            paddingTop: 0,
            height: '100%',
          }}
        >
          {renderContent()}
        </LinearGradientCard>
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      <ZoToast
        toastMessage={toast.toastMessage}
        displayToast={toast.displayToast}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
        zIndex={9999999}
      />
    </>
  );
};
