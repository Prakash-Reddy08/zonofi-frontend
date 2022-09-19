import { render } from '@testing-library/react';

import SellerMiddleware from './seller-middleware';

describe('SellerMiddleware', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerMiddleware />);
    expect(baseElement).toBeTruthy();
  });
});
