import { render } from '@testing-library/react';

import SellerStore from './seller-store';

describe('SellerStore', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerStore />);
    expect(baseElement).toBeTruthy();
  });
});
