import { render } from '@testing-library/react';

import SellerNavigation from './seller-navigation';

describe('SellerNavigation', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerNavigation />);
    expect(baseElement).toBeTruthy();
  });
});
