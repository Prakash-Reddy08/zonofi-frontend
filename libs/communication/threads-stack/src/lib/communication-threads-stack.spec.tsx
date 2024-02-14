import { render } from '@testing-library/react';

import CommunicationThreadsStack from './communication-threads-stack';

describe('CommunicationThreadsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationThreadsStack />);
    expect(baseElement).toBeTruthy();
  });
});
