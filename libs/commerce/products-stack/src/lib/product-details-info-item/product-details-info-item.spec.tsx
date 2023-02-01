import { render } from '@testing-library/react';

import ProductDetailsInfoItem from './product-details-info-item';

describe('ProductDetailsInfoItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ProductDetailsInfoItem />);
    expect(baseElement).toBeTruthy();
  });
});
