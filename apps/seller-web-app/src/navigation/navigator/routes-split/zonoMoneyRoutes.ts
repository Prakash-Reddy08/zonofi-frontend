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
    value: [
      
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.DAYBOOK_DETAILS.path,
    ],
    element: DaybookLayout,
  },
  ...[
    ALL_ROUTES.COLLECTION.path,
    ALL_ROUTES.DUE.path,
    ALL_ROUTES.DEPOSITED.path,
  ].map((value) => ({
    value: [ALL_ROUTES.DAYBOOK_BASE_ROUTE.path, value],
    element: DaybookViewAllLayout,
  })),
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.TEAM_COLLECTION.path,
    ],
    element: DaybookViewAllCollection,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.TEAM_COLLECTION.path,
    ],
    element: DaybookCollectionSummary,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY.path,
    ],
    element: DaybookOutStandingTeamMemberSummary,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.DUE_BY_CUSTOMER.path,
    ],
    element: DaybookViewAllDueByCustomer,
  },
  {
    value: [ALL_ROUTES.DAYBOOK_BASE_ROUTE.path, ALL_ROUTES.DUE_BY_ROUTE.path],
    element: DaybookViewAllDueByRoute,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY.path,
    ],
    element: DaybookCustomerLedgerSummary,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.OUTSTANDING_BY_ROUTE.path,
    ],
    element: DaybookOutStandingByRoute,
  },
  {
    value: [
      ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
      ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER.path,
    ],
    element: DaybookTeamMemberOutstanding,
  },
  {
    value: [ALL_ROUTES.CUSTOMER_BASE_ROUTE.path, ALL_ROUTES.CUSTOMER_LIST.path],
    element: ZonoMoneyCustomersLayout,
  },
  {
    value: [
      ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_PROFILE.path,
    ],
    element: CustomerProfileLayout,
  },
  {
    value: [
      ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_LEDGER.path,
    ],
    element: CustomerLedgerLayout,
  },
  {
    value: [
      ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_INVOICE.path,
    ],
    element: CustomerInvoiceLayout,
  },
  {
    value: [
      ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_TRANSACTION.path,
    ],
    element: CustomerTransactionLayout,
  },
  {
    value: [
      ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
      ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS.path,
    ],
    element: CustomerAccountLayout,
  },
  ...[
    ALL_ROUTES.ALL_INVOICES.path,
    ALL_ROUTES.OVERDUE_INVOICES.path,
    ALL_ROUTES.UNPAID_INVOICES.path,
    ALL_ROUTES.PAID_INVOICES.path,
  ].map((value) => ({
    value: [ALL_ROUTES.INVOICE_BASE_ROUTE.path, value],
    element: InvoiceLayout,
  })),
  {
    value: [
      ALL_ROUTES.INVOICE_BASE_ROUTE.path,
      ALL_ROUTES.INVOICE_DETAILS.path,
    ],
    element: InvoiceDetailsLayout,
  },
  {
    value: [ALL_ROUTES.TRANSACTIONS.path],
    element: PaymentsLayout,
  },
  {
    value: [ALL_ROUTES.RECEIVING_PAYMENTS.path],
    element: ReceivingPaymentsLayout,
  },
  {
    value: [ALL_ROUTES.SETTLEMENTS.path],
    element: SettlementHomeLayout,
  },
  {
    value: [ALL_ROUTES.RECORD_RECEIVING_PAYMENTS.path],
    element: RecordReceivingPaymentsLayout,
  },
  {
    value: [ALL_ROUTES.RECEIVING_PAYMENT_DETAILS.path],
    element: ReceivingPaymentsDetailsLayout,
  },
  {
    value: [ALL_ROUTES.RECORD_PAYMENT.path],
    element: PaymentsRecordsLayout,
  },
  {
    value: [ALL_ROUTES.PAYMENT_DETAILS.path],
    element: PaymentsDetailsLayout,
  },
];

export default zonoMoneyRoutes;
