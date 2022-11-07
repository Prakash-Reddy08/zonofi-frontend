import { render } from '@testing-library/react';

import SellerAppDesignSystem from './seller-app-design-system';

describe('SellerAppDesignSystem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerAppDesignSystem />);
    expect(baseElement).toBeTruthy();
  });
});
