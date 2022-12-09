import { render } from '@testing-library/react';

import CustomerCompanyDetails from './customer-company-details';

describe('CustomerCompanyDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerCompanyDetails />);
    expect(baseElement).toBeTruthy();
  });
});
