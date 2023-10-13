import { render } from '@testing-library/react';

import ListingPageBodyBaseLayout from './listing-page-body-base-layout';

describe('ListingPageBodyBaseLayout', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ListingPageBodyBaseLayout />);
    expect(baseElement).toBeTruthy();
  });
});
