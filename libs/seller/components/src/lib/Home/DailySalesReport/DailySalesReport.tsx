import React from 'react';
import './DailySalesReport.scss';
import { OrdersChart } from './charts/orders-chart';
import { PaymentsChart } from './charts/payments-chart';
import { InvoicesChart } from './charts/invoices-chart';

export const DailySalesReport: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  return (
    <div className="daily-sales-report-root">
      <OrdersChart startDate={startDate} endDate={endDate} />
      <PaymentsChart startDate={startDate} endDate={endDate} />
      <InvoicesChart startDate={startDate} endDate={endDate} />
    </div>
  );
};
