import { render } from '@testing-library/react';

import BankDetailsItem from './bank-details-item';

describe('BankDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BankDetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
