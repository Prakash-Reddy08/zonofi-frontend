import { render } from '@testing-library/react';

import GiftCard from './gift-card';

describe('GiftCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GiftCard />);
    expect(baseElement).toBeTruthy();
  });
});
