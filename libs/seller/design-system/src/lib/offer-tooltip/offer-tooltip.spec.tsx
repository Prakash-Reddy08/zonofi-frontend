import { render } from '@testing-library/react';

import OfferTooltip from './offer-tooltip';

describe('OfferTooltip', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OfferTooltip />);
    expect(baseElement).toBeTruthy();
  });
});
