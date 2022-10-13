import { render } from '@testing-library/react';

import InvoiceSettlementList from './invoice-settlement-list';

describe('InvoiceSettlementList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<InvoiceSettlementList />);
    expect(baseElement).toBeTruthy();
  });
});
