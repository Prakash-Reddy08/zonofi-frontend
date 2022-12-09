import { render } from '@testing-library/react';

import CustomerBusinessDetails from './customer-business-details';

describe('CustomerBusinessDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerBusinessDetails />);
    expect(baseElement).toBeTruthy();
  });
});
