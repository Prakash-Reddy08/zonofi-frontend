import { render } from '@testing-library/react';

import AddCustomer from './add-customer';

describe('AddCustomer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddCustomer />);
    expect(baseElement).toBeTruthy();
  });
});
