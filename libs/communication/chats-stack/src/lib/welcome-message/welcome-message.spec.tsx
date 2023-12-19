import { render } from '@testing-library/react';

import WelcomeMessage from './welcome-message';

describe('WelcomeMessage', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WelcomeMessage />);
    expect(baseElement).toBeTruthy();
  });
});
