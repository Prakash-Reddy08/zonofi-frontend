import { render } from '@testing-library/react';

import SellerUtilities from './seller-utilities';

describe('SellerUtilities', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerUtilities />);
    expect(baseElement).toBeTruthy();
  });
});
