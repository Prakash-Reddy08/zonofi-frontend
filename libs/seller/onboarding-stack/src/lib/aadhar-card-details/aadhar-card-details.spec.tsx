import { render } from '@testing-library/react';

import AadharCardDetails from './aadhar-card-details';

describe('AadharCardDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AadharCardDetails />);
    expect(baseElement).toBeTruthy();
  });
});
