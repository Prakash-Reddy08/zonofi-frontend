import React from 'react';
import { useRoutes } from 'react-router-dom';
import {
  CFA_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import { TurnoverSchemesScreen } from '../screens/turnover-schemes-screen';
import { CreateTurnoverSchemeScreen } from '../screens/create-turnover-scheme-screen';
import { InvoiceDetailsScreen } from '../screens/invoice-details-screen';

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
      path: '/admin/turnover-schemes/invoices/:id',
      element: <InvoiceDetailsScreen />,
    },
    {
      path: CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: PRINCIPAL_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_INVOICES,
      element: <TurnoverSchemesScreen />,
    },
    {
      path: '/admin/turnover-schemes/invoices/:id',
      element: <InvoiceDetailsScreen />,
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
  ]);
};
