import { render } from '@testing-library/react';

import SellerComponents from './seller-components';

describe('SellerComponents', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerComponents />);
    expect(baseElement).toBeTruthy();
  });
});
