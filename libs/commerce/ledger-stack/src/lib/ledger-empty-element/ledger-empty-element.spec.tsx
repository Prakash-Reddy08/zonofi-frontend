import { render } from '@testing-library/react';

import LedgerEmptyElement from './ledger-empty-element';

describe('LedgerEmptyElement', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerEmptyElement />);
    expect(baseElement).toBeTruthy();
  });
});
