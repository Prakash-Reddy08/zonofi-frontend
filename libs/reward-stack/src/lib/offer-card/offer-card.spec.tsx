import { render } from '@testing-library/react';

import OfferCard from './offer-card';

describe('OfferCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OfferCard />);
    expect(baseElement).toBeTruthy();
  });
});
