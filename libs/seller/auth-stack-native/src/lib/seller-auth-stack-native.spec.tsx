import { render } from '@testing-library/react';

import SellerAuthStackNative from './seller-auth-stack-native';

describe('SellerAuthStackNative', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerAuthStackNative />);
    expect(baseElement).toBeTruthy();
  });
});
