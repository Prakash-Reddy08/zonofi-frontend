import React from 'react';
import { render } from '@testing-library/react-native';

import ForwardChatChannelItem from './ForwardChatChannelItem';

describe('ForwardChatChannelItem', () => {
  it('should render successfully', () => {
    const { container } = render(<ForwardChatChannelItem />);
    expect(container).toBeTruthy();
  });
});
