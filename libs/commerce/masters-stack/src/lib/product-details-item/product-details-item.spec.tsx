import { render } from '@testing-library/react';

import ProductDetailsItem from './product-details-item';

describe('ProductDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
