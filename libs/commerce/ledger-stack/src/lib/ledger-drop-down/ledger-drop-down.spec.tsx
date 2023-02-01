import { render } from '@testing-library/react';

import LedgerDropDown from './ledger-drop-down';

describe('LedgerDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
