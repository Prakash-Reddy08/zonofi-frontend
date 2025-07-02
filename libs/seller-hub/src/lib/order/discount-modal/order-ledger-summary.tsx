import { OrderDataSummary } from '@zonofi/zono-money-store';
import { Divider } from '../../components';
import './discount-modal.scss';

const Strings = {
  TOTAL_ORDER_VALUE: 'Total Order Value',
  SCHEME_SAVINGS: 'Scheme Savings',
  GROSS_ORDER_VALUE: 'Gross Order Value',
  NET_ORDER_VALUE: 'Net Order Value',
  TAX: 'Tax',
};

interface OrderLedgerSummaryProps {
  orderSummary?: OrderDataSummary;
}

function OrderLedgerSummary({ orderSummary }: OrderLedgerSummaryProps) {
  if (!orderSummary) return null;

  const grossOrderValue =
    Number(orderSummary.total) - Number(orderSummary.discount);

  return (
    <div className="discount-modal__order-summary">
      <div>
        {Strings.TOTAL_ORDER_VALUE}: ₹{orderSummary.total}
      </div>
      <div>
        {Strings.SCHEME_SAVINGS}: ₹{orderSummary.discount}
      </div>
      <div>
        {Strings.GROSS_ORDER_VALUE}: ₹{grossOrderValue}
      </div>
      <div>
        {Strings.NET_ORDER_VALUE}: ₹{orderSummary.totalWithTax}
      </div>
      <div>
        {Strings.TAX}: ₹{orderSummary.tax}
      </div>
      <Divider className="discount-modal__divider" />
    </div>
  );
}

export { OrderLedgerSummary };
