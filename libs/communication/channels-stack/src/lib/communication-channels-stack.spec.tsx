import { render } from '@testing-library/react';

import CommunicationChannelsStack from './communication-channels-stack';

describe('CommunicationChannelsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationChannelsStack />);
    expect(baseElement).toBeTruthy();
  });
});
