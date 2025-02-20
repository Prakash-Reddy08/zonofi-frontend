import { render } from '@testing-library/react';

import RecommondedCheckoutButton from './recommonded-checkout-button';

describe('RecommondedCheckoutButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RecommondedCheckoutButton />);
    expect(baseElement).toBeTruthy();
  });
});
