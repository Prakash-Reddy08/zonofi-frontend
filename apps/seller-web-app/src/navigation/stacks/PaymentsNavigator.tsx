import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import {
  InvoiceLayout,
  EkycDetailsLayout,
  PaymentsStartLayout,
  PaymentsLayout,
  DashboardHomeLayout,
  DaybookLayout,
  ZonoMoneyCustomersLayout,
  CustomerProfileLayout,
  CustomerLedgerLayout,
  CustomerInvoiceLayout,
  CustomerTransactionLayout,
  CustomerAccountLayout,
  DaybookViewAllLayout,
  PaymentsRecordsLayout,
  InvoiceHelpSectionLayout,
  PaymentsDetailsLayout,
  InvoiceDetailsLayout,
  DaybookCollectionSummary,
  DaybookViewAllCollection,
  DaybookViewAllDueByCustomer,
  DaybookOutStandingByRoute,
  DaybookOutStandingTeamMemberSummary,
  DaybookCustomerLedgerSummary,
  DaybookViewAllDueByRoute,
  DaybookTeamMemberOutstanding,
  ReceivingPaymentsLayout,
  RecordReceivingPaymentsLayout,
  ReceivingPaymentsDetailsLayout,
  CommerceEmptyOrderAppWebView
} from '../../screens';

import { connect } from 'react-redux';
import {
  ekycOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { useRoute } from '@react-navigation/native';
import SettlementHomeLayout from '../../screens/Settlement/SettlementLayout';

const Payments = createStackNavigator();
const InovicesStack = createStackNavigator();
const EkycStack = createStackNavigator();
const DaybookStack = createStackNavigator();

function InvoicesStackScreen() {
  return (
    <InovicesStack.Navigator
      initialRouteName="all"
      screenOptions={{
        headerShown: false,
        title: 'Payment Invoices',
      }}
    >
      {/* here we need to pass the key in the props for status and
      change the component to payment invoice */}
      <InovicesStack.Screen name="all" component={InvoiceLayout} />
      <InovicesStack.Screen name="overDue" component={InvoiceLayout} />
      <InovicesStack.Screen name="unPaid" component={InvoiceLayout} />
      <InovicesStack.Screen name="paid" component={InvoiceLayout} />
      <InovicesStack.Screen name="details" component={InvoiceDetailsLayout} />
    </InovicesStack.Navigator>
  );
}

function CustomerStackScreen() {
  return (
    <InovicesStack.Navigator
      initialRouteName="list"
      screenOptions={{
        headerShown: false,
        title: 'Customers',
      }}
    >
      {/* here we need to pass the key in the props for status and
      change the component to payment invoice */}
      <InovicesStack.Screen name="list" component={CommerceEmptyOrderAppWebView} />
      <InovicesStack.Screen name="profile" component={CommerceEmptyOrderAppWebView} />
      <InovicesStack.Screen name="ledger" component={CommerceEmptyOrderAppWebView} />
      <InovicesStack.Screen name="invoice" component={CommerceEmptyOrderAppWebView} />
      <InovicesStack.Screen
        name="transaction"
        component={CommerceEmptyOrderAppWebView}
      />
      <InovicesStack.Screen
        name="accountDetails"
        component={CommerceEmptyOrderAppWebView}
      />
    </InovicesStack.Navigator>
  );
}

function DaybookStackScreen() {
  return (
    <DaybookStack.Navigator
      initialRouteName="details"
      screenOptions={{
        headerShown: false,
        title: 'Daybook',
      }}
    >
      <DaybookStack.Screen name="details" component={DaybookLayout} />
      <DaybookStack.Screen name="collection" component={DaybookViewAllLayout} />
      <DaybookStack.Screen
        name="teamCollection"
        component={DaybookViewAllCollection}
      />
      <DaybookStack.Screen
        name="teamCollectionSummary"
        component={DaybookCollectionSummary}
      />
      <DaybookStack.Screen
        name="dueByCustomerReport"
        component={DaybookViewAllDueByCustomer}
      />
      <DaybookStack.Screen
        name="dueByRoute"
        component={DaybookViewAllDueByRoute}
      />
      <DaybookStack.Screen
        name="teamMemberOutstandingSummary"
        component={DaybookOutStandingTeamMemberSummary}
      />
      <DaybookStack.Screen
        name="customerLedgerSummary"
        component={DaybookCustomerLedgerSummary}
      />
      <DaybookStack.Screen
        name="outstandingByRoute"
        component={DaybookOutStandingByRoute}
      />
      <DaybookStack.Screen
        name="outstandingByTeamMember"
        component={DaybookTeamMemberOutstanding}
      />
      <DaybookStack.Screen name="due" component={DaybookViewAllLayout} />
      <DaybookStack.Screen name="deposited" component={DaybookViewAllLayout} />
    </DaybookStack.Navigator>
  );
}

function EkycStackScreen() {
  return (
    <EkycStack.Navigator
      initialRouteName="ekycDetails"
      screenOptions={{
        headerShown: false,
        title: 'EKyc',
      }}
    >
      {/* here we need to pass the key in the props for status and
      change the component to payment invoice */}
      <EkycStack.Screen name="ekycDetails" component={EkycDetailsLayout} />
    </EkycStack.Navigator>
  );
}

const PaymentsNavigator = (props) => {
  const { ekycData, isInZonoMoney, isPaymentInvoicesAvailable } = props;
  const isKycCompleted = isInZonoMoney;
  const isInitStep = ['INIT', undefined].includes(ekycData?.kycStatus);
  const route = useRoute();
  return (
    <>
      <Payments.Navigator
        initialRouteName={
          isKycCompleted
            ? !isPaymentInvoicesAvailable
              ? 'invoiceHelp'
              : 'daybook'
            : isInitStep
            ? 'getStarted'
            : 'ekyc'
        }
        screenOptions={{
          headerShown: false,
          title: 'Payments',
        }}
      >
        {isKycCompleted && isPaymentInvoicesAvailable ? (
          <>
            {/* <Payments.Screen name="dashboard" component={DashboardHomeLayout} /> */}
            <Payments.Screen name="daybook" component={DaybookStackScreen} />
            <Payments.Screen name="invoices" component={InvoicesStackScreen} />
            <Payments.Screen name="transactions" component={PaymentsLayout} />
            <Payments.Screen
              name="receivingPayments"
              component={ReceivingPaymentsLayout}
            />
            <Payments.Screen
              name="recordReceivingPayments"
              component={RecordReceivingPaymentsLayout}
            />
            <Payments.Screen
              name="receivingPaymentsDetails"
              component={ReceivingPaymentsDetailsLayout}
            />
            <Payments.Screen name="customers" component={CustomerStackScreen} />
            <Payments.Screen name="records" component={PaymentsRecordsLayout} />
            <Payments.Screen name="details" component={PaymentsDetailsLayout} />
            <Payments.Screen
              name="settlements"
              component={SettlementHomeLayout}
            />

            {(route.params as any)?.screen === 'invoiceHelp' && (
              <Payments.Screen
                name="invoiceHelp"
                component={InvoiceHelpSectionLayout}
              />
            )}
          </>
        ) : (
          <>
            {isKycCompleted && !isPaymentInvoicesAvailable ? (
              <Payments.Screen
                name="invoiceHelp"
                component={InvoiceHelpSectionLayout}
              />
            ) : (
              <>
                <Payments.Screen
                  name="getStarted"
                  component={PaymentsStartLayout}
                />
                <Payments.Screen name="ekyc" component={EkycStackScreen} />
              </>
            )}
          </>
        )}
      </Payments.Navigator>
    </>
  );
};
const mapStateToProps = () => {
  const ekycData = ekycOperations.getEkycData();
  const workspaceId = userOperations.getUser()?.workspaceId;
  //@ts-ignore
  const workspaceData = workspacesOperations.getWorkspaceById(workspaceId);
  const isPaymentInvoicesAvailable = workspaceData?.isPaymentInvoicesAvailable;
  const isInZonoMoney = workspaceData?.isInZonoMoney;
  return { ekycData, isInZonoMoney, isPaymentInvoicesAvailable };
};
export default connect(mapStateToProps)(PaymentsNavigator);
