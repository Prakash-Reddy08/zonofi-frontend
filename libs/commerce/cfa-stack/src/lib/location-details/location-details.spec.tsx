import { render } from '@testing-library/react';

import LocationDetails from './location-details';

describe('LocationDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LocationDetails />);
    expect(baseElement).toBeTruthy();
  });
});
