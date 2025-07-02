import { OrderDataSummary } from '@zonofi/zono-money-store';
import { Divider } from '../../components';
import './discount-modal.scss';

interface OrderLedgerSummaryProps {
  orderSummary?: OrderDataSummary;
}
function OrderLedgerSummary({ orderSummary }: OrderLedgerSummaryProps) {
  if (!orderSummary) return null;
  return (
    <div style={{ marginBottom: 16 }}>
      <div>Total Order Value: ₹{orderSummary.total}</div>
      <div>Scheme Savings: ₹{orderSummary.discount}</div>
      <div>
        Gross Order Value: ₹
        {Number(orderSummary.total) - Number(orderSummary.discount)}
      </div>
      <div>Net Order Value: ₹{orderSummary.totalWithTax}</div>
      <div>Tax: ₹{orderSummary.tax}</div>
      <Divider className="discount-modal__divider" />
    </div>
  );
}

export { OrderLedgerSummary };
