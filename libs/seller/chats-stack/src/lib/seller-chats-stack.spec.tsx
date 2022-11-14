import { render } from '@testing-library/react';

import SellerChatsStack from './seller-chats-stack';

describe('SellerChatsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerChatsStack />);
    expect(baseElement).toBeTruthy();
  });
});
