import { render } from '@testing-library/react';

import SellerNewSellerNewTest from './seller-new-seller-new-test';

describe('SellerNewSellerNewTest', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerNewSellerNewTest />);
    expect(baseElement).toBeTruthy();
  });
});
