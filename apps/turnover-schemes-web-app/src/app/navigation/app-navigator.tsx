import React from 'react';
import { useRoutes } from 'react-router-dom';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import {
  TurnoverSchemesScreen,
  CreateTurnoverSchemeScreen,
  InvoiceDetailsScreen,
  TurnoverSchemeDetailsScreen,
  TurnoverCustomerDetailsScreen,
  TurnoverInvoiceDetailsScreen,
} from '../screens';

export const AppNavigator: React.FC = () => {
  return useRoutes([
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICE_DETAILS,
      element: <TurnoverInvoiceDetailsScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICE_DETAILS,
      element: <TurnoverInvoiceDetailsScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
      element: <CreateTurnoverSchemeScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME,
      element: <CreateTurnoverSchemeScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
      element: <TurnoverSchemeDetailsScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_DETAILS,
      element: <TurnoverSchemeDetailsScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_CUSTOMERS_DETAILS,
      element: <TurnoverCustomerDetailsScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_CUSTOMERS_DETAILS,
      element: <TurnoverCustomerDetailsScreen />,
    },
  ]);
};
