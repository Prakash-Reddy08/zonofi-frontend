import { render } from '@testing-library/react';

import LedgerDatePicker from './ledger-date-picker';

describe('LedgerDatePicker', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerDatePicker />);
    expect(baseElement).toBeTruthy();
  });
});
