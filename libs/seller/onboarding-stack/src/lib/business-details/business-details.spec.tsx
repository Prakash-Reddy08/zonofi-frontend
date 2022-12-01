import { render } from '@testing-library/react';

import BusinessDetails from './business-details';

describe('BusinessDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BusinessDetails />);
    expect(baseElement).toBeTruthy();
  });
});
