import { render } from '@testing-library/react';

import ListingPageBaseLayout from './listing-page-base-layout';

describe('ListingPageBaseLayout', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ListingPageBaseLayout />);
    expect(baseElement).toBeTruthy();
  });
});
