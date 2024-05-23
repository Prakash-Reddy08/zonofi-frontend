import React from 'react';
import './DailySalesReport.scss';
import { OrdersChart } from './charts/orders-chart';
import { PaymentsChart } from './charts/payments-chart';
import { InvoicesChart } from './charts/invoices-chart';

export const DailySalesReport: React.FC = () => {
  return (
    <div className="daily-sales-report-root">
      <OrdersChart />
      <PaymentsChart />
      <InvoicesChart />
    </div>
  );
};
