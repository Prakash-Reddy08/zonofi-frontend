import { render } from '@testing-library/react';

import SellerHomeStack from './seller-home-stack';

describe('SellerHomeStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerHomeStack />);
    expect(baseElement).toBeTruthy();
  });
});
