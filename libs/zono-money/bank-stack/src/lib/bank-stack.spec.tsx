import { render } from '@testing-library/react';

import BankStack from './bank-stack';

describe('BankStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BankStack />);
    expect(baseElement).toBeTruthy();
  });
});
