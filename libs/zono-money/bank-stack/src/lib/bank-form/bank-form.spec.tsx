import { render } from '@testing-library/react';

import BankForm from './bank-form';

describe('BankForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BankForm />);
    expect(baseElement).toBeTruthy();
  });
});
