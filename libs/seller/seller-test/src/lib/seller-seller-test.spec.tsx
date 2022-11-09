import { render } from '@testing-library/react';

import SellerSellerTest from './seller-seller-test';

describe('SellerSellerTest', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerSellerTest />);
    expect(baseElement).toBeTruthy();
  });
});
