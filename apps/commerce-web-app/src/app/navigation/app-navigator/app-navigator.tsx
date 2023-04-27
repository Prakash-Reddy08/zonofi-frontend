import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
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
} from '../../screens';
import { ROUTES } from '../routes';

const AppStack = createStackNavigator()
const Principal = createStackNavigator()
const Sales = createStackNavigator()
const SalesSettings = createStackNavigator()
//   PRINCIPAL_ORDER_LIST: '/admin/principal/orders',
//   PRINCIPAL_ORDER_DETAILS_SCREEN: '/admin/principal/orderDetails',
//   PRINCIPAL_PRODUCTS_SCREEN: '/admin/principal/products',
//   PRINCIPAL_SCHEMES_SCREEN: '/admin/principal/schemes',
//   PRINCIPAL_LEDGER_SCREEN: '/admin/principal/ledger',
//   PRINCIPAL_LEDGER_PAYMENT_DETAILS_SCREEN: '/admin/principal/ledgerDetails',
//   EMPTY_ORDERS_SCREEN: '/admin/principal/emptyOrder',


// SALES_LEDGER_SCREEN: '/admin/sales/ledgers',
// SALES_ORDER_LIST: '/admin/sales/orders',
// SALES_SCHEMES_SCREEN: '/admin/sales/schemes',
// SALES_ORDER_DETAILS_SCREEN: '/admin/sales/orderDetails',
// SALES_PRODUCTS_SCREEN: '/admin/sales/products',
// SALES_LEDGER_PAYMENT_DETAILS_SCREEN: '/admin/sales/ledgerDetails',
// CREATE_SCHEMES_SCREEN: '/admin/sales/createScheme',
// CFA_SCREEN: '/admin/sales/settings/cfa',
// DIVISIONS_SCREEN: '/admin/sales/settings/division',

// const SalesSettingsNavigator = () => {
//   return (
//     <SalesSettings.Navigator>
//       <SalesSettings.Screen
//         name="cfa"
//         component={CfaScreen}
//         initialParams={{ salesPage: true }}
//         options={{ headerShown: false}}
//       />
//       <SalesSettings.Screen
//         name="division"
//         component={DivisionScreen}
//         initialParams={{ salesPage: true }}
//         options={{ headerShown: false}}
//       />
//   </SalesSettings.Navigator>
//   )
// }

// export const PrincipalsNavigator = () => {
//   return (
//     <Principal.Navigator
//       screenOptions={{
//         title: 'Principal',
//       }}
//     >
//         <Principal.Screen
//             name="ledger"
//             component={LedgerScreen}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <Principal.Screen
//             name="ledgerDetails"
//             component={PaymentDetailsScreen}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <Principal.Screen
//             name="products"
//             component={ProductsScreen}
//             options={{
//               headerShown: false,
//             }}
//           />
//             <Principal.Screen
//               name="orders"
//               component={OrderScreen}
//               options={{
//                 headerShown: false,
//               }}
//             />
//           <Principal.Screen
//               name="orderDetails"
//               component={OrderDetailsScreen}
//               options={{
//                 headerShown: false,
//               }}
//           />
//           <Principal.Screen
//             name="schemes"
//             component={SchemesScreen}
//             options={{
//               headerShown: false,
//             }}
//           />
//           <Principal.Screen
//             name="emptyOrder"
//             component={EmptyOrderScreen}
//             options={{
//               headerShown: false,
//             }}
//           />
//     </Principal.Navigator>
//   );
// };

// export const SalesNavigator = () => {
//   return (
//     <Sales.Navigator
//       screenOptions={{
//         title: 'Sales',
//       }}
//     >
//       <Sales.Screen
//         name="ledgers"
//         component={LedgerScreen}
//         initialParams={{
//           salesPage: true,
//         }}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen
//         name="ledgerDetails"
//         component={PaymentDetailsScreen}
//         initialParams={{
//           salesPage: true,
//         }}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen
//         name="orders"
//         component={OrderScreen}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen 
//         name="orderDetails"
//         component={OrderDetailsScreen}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen
//         name="products"
//         component={ProductsScreen}
//         initialParams={{
//           salesPage: true,
//         }}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen
//         name="schemes"
//         component={SchemesScreen}
//         initialParams={{
//           salesPage: true,
//         }}
//         options={{
//           headerShown: false,
//         }}
//       />
//       <Sales.Screen
//         name="createScheme"
//         component={CreateSchemesScreen}
//         initialParams={{
//           salesPage: true,
//         }}
//         options={{
//           headerShown: false,
//         }}
//       />      
//       <Sales.Screen
//         name="settings"
//         component={SalesSettingsNavigator}
//         initialParams={{ salesPage: true }}
//         options={{ headerShown: false }}
//       />
//     </Sales.Navigator>
//   );
// };


export const AppNavigator = () => {
//   return (
//       <AppStack.Navigator
//         screenOptions={() => {
//           return {
//             headerShown: false,
//           };
//         }}
//       >
//         <AppStack.Screen
//           name={'principal'}
//           component={PrincipalsNavigator}
//           options={{
//             animationEnabled: false,
//             headerShown: false,
//           }}
//         />
//         <AppStack.Screen
//           name={'sales'}
//           component={SalesNavigator}
//           options={{
//             animationEnabled: false,
//             headerShown: false,
//           }}
//         />
//       </AppStack.Navigator>
//   )
  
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
        <Route path={ROUTES.CFA_SCREEN} element={<CfaScreen />} />
        <Route path={ROUTES.DIVISIONS_SCREEN} element={<DivisionScreen />} />
      </Routes>
    </BrowserRouter>
  );
};
