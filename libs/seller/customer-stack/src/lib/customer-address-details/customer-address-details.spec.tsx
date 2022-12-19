import { render } from '@testing-library/react';

import CustomerAddressDetails from './customer-address-details';

describe('CustomerAddressDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerAddressDetails />);
    expect(baseElement).toBeTruthy();
  });
});
