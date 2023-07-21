import { render } from '@testing-library/react';

import FindAndMapProduct from './find-and-map-product';

describe('FindAndMapProduct', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FindAndMapProduct />);
    expect(baseElement).toBeTruthy();
  });
});
