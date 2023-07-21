import { render } from '@testing-library/react';

import PlaceOrder from './place-order';

describe('PlaceOrder', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PlaceOrder />);
    expect(baseElement).toBeTruthy();
  });
});
