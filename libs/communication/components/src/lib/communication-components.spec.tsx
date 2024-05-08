import { render } from '@testing-library/react';

import CommunicationComponents from './communication-components';

describe('CommunicationComponents', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommunicationComponents />);
    expect(baseElement).toBeTruthy();
  });
});
