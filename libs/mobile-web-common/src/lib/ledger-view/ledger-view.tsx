import {
  LedgerRowClosing,
  LedgerRowContent,
  LedgerRowHeader,
  LedgerRowOpening,
} from '../ledger-row';
import './ledger-view.scss';

export interface LedgerViewProps {}

export const LedgerView: React.FC<LedgerViewProps> = () => {
  return (
    <div className="ledger-view-container">
      <LedgerRowHeader rows={['Ledger', 'Debit', 'Credit']} />
      <LedgerRowOpening credit={undefined} debit={2062261.7} date={'21 Oct'} />
      <div className="ledger-view-content-wrapper">
        <LedgerRowContent
          date={'21 Oct'}
          credit={undefined}
          debit={2062261.7}
          paymentId="CN/25-26/KAL/251002"
          status="Credit Note"
        />
      </div>
      <LedgerRowClosing closingBalance={2263512.63} />
    </div>
  );
};
