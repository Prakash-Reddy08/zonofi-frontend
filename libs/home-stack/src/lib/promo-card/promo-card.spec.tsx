import { render } from '@testing-library/react';

import PromoCard from './promo-card';

describe('PromoCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PromoCard />);
    expect(baseElement).toBeTruthy();
  });
});
