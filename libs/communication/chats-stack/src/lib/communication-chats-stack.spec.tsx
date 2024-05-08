import { render } from '@testing-library/react';

import CommunicationChatsStack from './communication-chats-stack';

describe('CommunicationChatsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationChatsStack />);
    expect(baseElement).toBeTruthy();
  });
});
