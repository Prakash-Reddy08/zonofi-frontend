import { render } from '@testing-library/react';

import CustomerRepresentativeDetails from './customer-representative-details';

describe('CustomerRepresentativeDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerRepresentativeDetails />);
    expect(baseElement).toBeTruthy();
  });
});
