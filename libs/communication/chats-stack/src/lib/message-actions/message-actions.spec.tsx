import { render } from '@testing-library/react';

import MessageActions from './message-actions';

describe('MessageActions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MessageActions />);
    expect(baseElement).toBeTruthy();
  });
});
