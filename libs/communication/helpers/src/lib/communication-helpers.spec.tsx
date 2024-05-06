import { render } from '@testing-library/react';

import CommunicationHelpers from './communication-helpers';

describe('CommunicationHelpers', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationHelpers />);
    expect(baseElement).toBeTruthy();
  });
});
