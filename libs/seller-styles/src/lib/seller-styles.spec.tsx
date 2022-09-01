import { render } from '@testing-library/react';

import SellerStyles from './seller-styles';

describe('SellerStyles', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerStyles />);
    expect(baseElement).toBeTruthy();
  });
});
