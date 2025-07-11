import { render } from '@testing-library/react';

import { ProductQuantityInfo } from './product-quantity-info';

describe('ProductQuantityInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductQuantityInfo />);
    expect(baseElement).toBeTruthy();
  });
});
