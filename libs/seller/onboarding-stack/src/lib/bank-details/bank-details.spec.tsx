import { render } from '@testing-library/react';

import BankDetails from './bank-details';

describe('BankDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BankDetails />);
    expect(baseElement).toBeTruthy();
  });
});
