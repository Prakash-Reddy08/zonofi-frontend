import { render } from '@testing-library/react';

import CfaCustomerList from './cfa-customer-list';

describe('CfaCustomerList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaCustomerList />);
    expect(baseElement).toBeTruthy();
  });
});
