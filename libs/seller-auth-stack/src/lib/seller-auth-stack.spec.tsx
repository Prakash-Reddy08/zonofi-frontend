import { render } from '@testing-library/react';

import SellerAuthStack from './seller-auth-stack';

describe('SellerAuthStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerAuthStack />);
    expect(baseElement).toBeTruthy();
  });
});
