import { render } from '@testing-library/react';

import CommunicationZoeyStack from './communication-zoey-stack';

describe('CommunicationZoeyStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationZoeyStack />);
    expect(baseElement).toBeTruthy();
  });
});
