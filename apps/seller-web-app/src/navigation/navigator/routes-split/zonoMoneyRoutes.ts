import { ALL_ROUTES } from '@zonofi/shared';
import {
  CustomerAccountLayout,
  CustomerInvoiceLayout,
  CustomerLedgerLayout,
  CustomerProfileLayout,
  CustomerTransactionLayout,
  DaybookCollectionSummary,
  DaybookCustomerLedgerSummary,
  DaybookLayout,
  DaybookOutStandingByRoute,
  DaybookOutStandingTeamMemberSummary,
  DaybookTeamMemberOutstanding,
  DaybookViewAllCollection,
  DaybookViewAllDueByCustomer,
  DaybookViewAllDueByRoute,
  DaybookViewAllLayout,
  InvoiceDetailsLayout,
  InvoiceLayout,
  PaymentsDetailsLayout,
  PaymentsLayout,
  PaymentsRecordsLayout,
  ReceivingPaymentsDetailsLayout,
  ReceivingPaymentsLayout,
  RecordReceivingPaymentsLayout,
  SettlementHomeLayout,
  ZonoMoneyCustomersLayout,
} from '../../../screens';

const zonoMoneyRoutes = [
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.DAYBOOK_DETAILS],
    element: DaybookLayout,
  },
  ...[ALL_ROUTES.COLLECTION, ALL_ROUTES.DUE, ALL_ROUTES.DEPOSITED].map(
    (path) => ({
      path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, path],
      element: DaybookViewAllLayout,
    })
  ),
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.TEAM_COLLECTION],
    element: DaybookViewAllCollection,
  },
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.TEAM_COLLECTION_SUMMARY],
    element: DaybookCollectionSummary,
  },
  {
    path: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE,
      ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY,
    ],
    element: DaybookOutStandingTeamMemberSummary,
  },
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.DUE_BY_CUSTOMER],
    element: DaybookViewAllDueByCustomer,
  },
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.DUE_BY_ROUTE],
    element: DaybookViewAllDueByRoute,
  },
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY],
    element: DaybookCustomerLedgerSummary,
  },
  {
    path: [ALL_ROUTES.DAYBOOK_BASE_ROUTE, ALL_ROUTES.OUTSTANDING_BY_ROUTE],
    element: DaybookOutStandingByRoute,
  },
  {
    path: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE,
      ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER,
    ],
    element: DaybookTeamMemberOutstanding,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_LIST],
    element: ZonoMoneyCustomersLayout,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_PROFILE],
    element: CustomerProfileLayout,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_LEDGER],
    element: CustomerLedgerLayout,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_INVOICE],
    element: CustomerInvoiceLayout,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_TRANSACTION],
    element: CustomerTransactionLayout,
  },
  {
    path: [ALL_ROUTES.CUSTOMER_BASE_ROUTE, ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS],
    element: CustomerAccountLayout,
  },
  ...[
    ALL_ROUTES.ALL_INVOICES,
    ALL_ROUTES.OVERDUE_INVOICES,
    ALL_ROUTES.UNPAID_INVOICES,
    ALL_ROUTES.PAID_INVOICES,
  ].map((path) => ({
    path: [ALL_ROUTES.INVOICE_BASE_ROUTE, path],
    element: InvoiceLayout,
  })),
  {
    path: [ALL_ROUTES.INVOICE_BASE_ROUTE, ALL_ROUTES.INVOICE_DETAILS],
    element: InvoiceDetailsLayout,
  },
  {
    path: [ALL_ROUTES.TRANSACTIONS],
    element: PaymentsLayout,
  },
  {
    path: [ALL_ROUTES.RECEIVING_PAYMENTS],
    element: ReceivingPaymentsLayout,
  },
  {
    path: [ALL_ROUTES.SETTLEMENTS],
    element: SettlementHomeLayout,
  },
  {
    path: [ALL_ROUTES.RECORD_RECEIVING_PAYMENTS],
    element: RecordReceivingPaymentsLayout,
  },
  {
    path: [ALL_ROUTES.RECEIVING_PAYMENT_DETAILS],
    element: ReceivingPaymentsDetailsLayout,
  },
  {
    path: [ALL_ROUTES.RECORD_PAYMENT],
    element: PaymentsRecordsLayout,
  },
  {
    path: [ALL_ROUTES.PAYMENT_DETAILS],
    element: PaymentsDetailsLayout,
  },
];

export default zonoMoneyRoutes;
