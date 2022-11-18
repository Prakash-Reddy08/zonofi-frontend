import { render } from '@testing-library/react';

import SellerChannelsStack from './seller-channels-stack';

describe('SellerChannelsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerChannelsStack />);
    expect(baseElement).toBeTruthy();
  });
});
