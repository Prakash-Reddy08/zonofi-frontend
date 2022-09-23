import { render } from '@testing-library/react';

import SellerHelpers from './seller-helpers';

describe('SellerHelpers', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerHelpers />);
    expect(baseElement).toBeTruthy();
  });
});
