// import { ALL_ROUTES } from '@zonofi/shared';
// import {
//   CustomerAccountLayout,
//   CustomerInvoiceLayout,
//   CustomerLedgerLayout,
//   CustomerProfileLayout,
//   CustomerTransactionLayout,
//   DaybookCollectionSummary,
//   DaybookCustomerLedgerSummary,
//   DaybookLayout,
//   DaybookOutStandingByRoute,
//   DaybookOutStandingTeamMemberSummary,
//   DaybookTeamMemberOutstanding,
//   DaybookViewAllCollection,
//   DaybookViewAllDueByCustomer,
//   DaybookViewAllDueByRoute,
//   DaybookViewAllLayout,
//   InvoiceDetailsLayout,
//   InvoiceLayout,
//   PaymentsDetailsLayout,
//   PaymentsLayout,
//   PaymentsRecordsLayout,
//   ReceivingPaymentsDetailsLayout,
//   ReceivingPaymentsLayout,
//   RecordReceivingPaymentsLayout,
//   SettlementHomeLayout,
//   ZonoMoneyCustomersLayout,
// } from '../../../screens';

// const zonoMoneyRoutes = [
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.DAYBOOK_DETAILS.path,
//     ],
//     element: DaybookLayout,
//     permissions: ALL_ROUTES.DAYBOOK_DETAILS.permissions,
//   },
//   ...[
//     ALL_ROUTES.COLLECTION.path,
//     ALL_ROUTES.DUE.path,
//     ALL_ROUTES.DEPOSITED.path,
//   ].map((value) => ({
//     value: [ALL_ROUTES.DAYBOOK_BASE_ROUTE.path, value],
//     element: DaybookViewAllLayout,
//     permissions: ALL_ROUTES.COLLECTION.permissions,
//   })),
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.TEAM_COLLECTION.path,
//     ],
//     element: DaybookViewAllCollection,
//     permissions: ALL_ROUTES.TEAM_COLLECTION.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.TEAM_COLLECTION.path,
//     ],
//     element: DaybookCollectionSummary,
//     permissions: ALL_ROUTES.TEAM_COLLECTION.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY.path,
//     ],
//     element: DaybookOutStandingTeamMemberSummary,
//     permissions: ALL_ROUTES.TEAM_MEMBER_OUTSTANDING_SUMMARY.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.DUE_BY_CUSTOMER.path,
//     ],
//     element: DaybookViewAllDueByCustomer,
//     permissions: ALL_ROUTES.DUE_BY_CUSTOMER.permissions,
//   },
//   {
//     value: [ALL_ROUTES.DAYBOOK_BASE_ROUTE.path, ALL_ROUTES.DUE_BY_ROUTE.path],
//     element: DaybookViewAllDueByRoute,
//     permissions: ALL_ROUTES.DUE_BY_ROUTE.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY.path,
//     ],
//     element: DaybookCustomerLedgerSummary,
//     permissions: ALL_ROUTES.CUSTOMER_LEDGER_SUMMARY.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.OUTSTANDING_BY_ROUTE.path,
//     ],
//     element: DaybookOutStandingByRoute,
//     permissions: ALL_ROUTES.OUTSTANDING_BY_ROUTE.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
//       ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER.path,
//     ],
//     element: DaybookTeamMemberOutstanding,
//     permissions: ALL_ROUTES.OUTSTANDING_BY_TEAM_MEMBER.permissions,
//   },
//   {
//     value: [ALL_ROUTES.CUSTOMER_BASE_ROUTE.path, ALL_ROUTES.CUSTOMER_LIST.path],
//     element: ZonoMoneyCustomersLayout,
//     permissions: ALL_ROUTES.CUSTOMER_LIST.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_PROFILE.path,
//     ],
//     element: CustomerProfileLayout,
//     permissions: ALL_ROUTES.CUSTOMER_PROFILE.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_LEDGER.path,
//     ],
//     element: CustomerLedgerLayout,
//     permissions: ALL_ROUTES.CUSTOMER_LEDGER.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_INVOICE.path,
//     ],
//     element: CustomerInvoiceLayout,
//     permissions: ALL_ROUTES.CUSTOMER_INVOICE.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_TRANSACTION.path,
//     ],
//     element: CustomerTransactionLayout,
//     permissions: ALL_ROUTES.CUSTOMER_TRANSACTION.permissions,
//   },
//   {
//     value: [
//       ALL_ROUTES.CUSTOMER_BASE_ROUTE.path,
//       ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS.path,
//     ],
//     element: CustomerAccountLayout,
//     permissions: ALL_ROUTES.CUSTOMER_ACCOUNT_DETAILS.permissions,
//   },
//   ...[
//     ALL_ROUTES.ALL_INVOICES.path,
//     ALL_ROUTES.OVERDUE_INVOICES.path,
//     ALL_ROUTES.UNPAID_INVOICES.path,
//     ALL_ROUTES.PAID_INVOICES.path,
//   ].map((value) => ({
//     value: [ALL_ROUTES.INVOICE_BASE_ROUTE.path, value],
//     element: InvoiceLayout,
//     permissions: ALL_ROUTES.PAID_INVOICES.permissions,
//   })),
//   {
//     value: [
//       ALL_ROUTES.INVOICE_BASE_ROUTE.path,
//       ALL_ROUTES.INVOICE_DETAILS.path,
//     ],
//     element: InvoiceDetailsLayout,
//     permissions: ALL_ROUTES.INVOICE_DETAILS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.TRANSACTIONS.path],
//     element: PaymentsLayout,
//     permissions: ALL_ROUTES.TRANSACTIONS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.TRANSACTIONS.path],
//     element: ReceivingPaymentsLayout,
//     permissions: ALL_ROUTES.TRANSACTIONS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.SETTLEMENTS.path],
//     element: SettlementHomeLayout,
//     permissions: ALL_ROUTES.SETTLEMENTS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.RECORD_RECEIVING_PAYMENTS.path],
//     element: RecordReceivingPaymentsLayout,
//     permissions: ALL_ROUTES.RECORD_RECEIVING_PAYMENTS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.RECEIVING_PAYMENT_DETAILS.path],
//     element: ReceivingPaymentsDetailsLayout,
//     permissions: ALL_ROUTES.RECEIVING_PAYMENT_DETAILS.permissions,
//   },
//   {
//     value: [ALL_ROUTES.RECORD_PAYMENT.path],
//     element: PaymentsRecordsLayout,
//     permissions: ALL_ROUTES.RECORD_PAYMENT.permissions,
//   },
//   {
//     value: [ALL_ROUTES.PAYMENT_DETAILS.path],
//     element: PaymentsDetailsLayout,
//     permissions: ALL_ROUTES.PAYMENT_DETAILS.permissions,
//   },
// ];

const zonoMoneyRoutes = [];
export default zonoMoneyRoutes;
