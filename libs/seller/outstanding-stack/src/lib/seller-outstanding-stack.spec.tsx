import { render } from '@testing-library/react';

import SellerOutstandingStack from './seller-outstanding-stack';

describe('SellerOutstandingStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerOutstandingStack />);
    expect(baseElement).toBeTruthy();
  });
});
