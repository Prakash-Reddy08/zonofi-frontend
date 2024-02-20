import { render } from '@testing-library/react';

import ReplaceProduct from './replace-product';

describe('ReplaceProduct', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReplaceProduct />);
    expect(baseElement).toBeTruthy();
  });
});
