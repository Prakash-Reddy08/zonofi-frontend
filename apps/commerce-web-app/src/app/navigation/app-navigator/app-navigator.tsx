import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  CreateSchemesScreen,
  EmptyOrderScreen,
  LoadingScreen,
  OrderScreen,
  OrderDetailsScreen,
  SchemesScreen,
  LedgerScreen,
  CfaScreen,
  ProductsScreen,
  PaymentDetailsScreen,
  DivisionScreen,
  CustomersScreen,
  CustomerProfileScreen,
  CustomerInvoiceScreen,
  CustomerLedgerScreen,
  CustomerTransactionScreen,
  CustomerAccountDetailsScreen,
} from '../../screens';
import { ROUTES } from '../routes';

export const AppNavigator = () => {
  return (
    <BrowserRouter>
      <LoadingScreen />
      <Routes>
        <Route path={ROUTES.PRINCIPAL_ORDER_LIST} element={<OrderScreen />} />
        <Route path={ROUTES.SALES_ORDER_LIST} element={<OrderScreen />} />
        <Route
          path={ROUTES.PRINCIPAL_ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.SALES_ORDER_DETAILS_SCREEN}
          element={<OrderDetailsScreen />}
        />
        <Route
          path={ROUTES.EMPTY_ORDERS_SCREEN}
          element={<EmptyOrderScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_SCHEMES_SCREEN}
          element={<SchemesScreen />}
        />
        <Route path={ROUTES.SALES_SCHEMES_SCREEN} element={<SchemesScreen />} />
        <Route
          path={ROUTES.CREATE_SCHEMES_SCREEN}
          element={<CreateSchemesScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_LEDGER_SCREEN}
          element={<LedgerScreen />}
        />
        <Route path={ROUTES.SALES_LEDGER_SCREEN} element={<LedgerScreen />} />
        <Route
          path={ROUTES.PRINCIPAL_LEDGER_PAYMENT_DETAILS_SCREEN}
          element={<PaymentDetailsScreen />}
        />
        <Route
          path={ROUTES.SALES_LEDGER_PAYMENT_DETAILS_SCREEN}
          element={<PaymentDetailsScreen />}
        />
        <Route
          path={ROUTES.PRINCIPAL_PRODUCTS_SCREEN}
          element={<ProductsScreen />}
        />
        <Route
          path={ROUTES.SALES_PRODUCTS_SCREEN}
          element={<ProductsScreen />}
        />
        <Route 
          path={ROUTES.CFA_SCREEN} 
          element={<CfaScreen />} 
        />
        <Route 
          path={ROUTES.DIVISIONS_SCREEN} 
          element={<DivisionScreen />} 
        />
        <Route 
          path={ROUTES.CUSTOMER_SCREEN} 
          element={<CustomersScreen/>} 
        />
        <Route 
          path={ROUTES.CUSTOMER_PROFILE_SCREEN} 
          element={<CustomerProfileScreen/>} 
        />
        <Route 
          path={ROUTES.CUSTOMER_LEDGER_SCREEN} 
          element={<CustomerLedgerScreen/>} 
        />
        <Route 
          path={ROUTES.CUSTOMER_INVOICE_SCREEN} 
          element={<CustomerInvoiceScreen/>} 
        />
        <Route 
          path={ROUTES.CUSTOMER_TRANSACTION_SCREEN} 
          element={<CustomerTransactionScreen/>} 
        />
        <Route 
          path={ROUTES.CUSTOMER_ACCOUNT_DETAILS_SCREEN} 
          element={<CustomerAccountDetailsScreen/>} 
        />
      </Routes>
    </BrowserRouter>
  );
};
