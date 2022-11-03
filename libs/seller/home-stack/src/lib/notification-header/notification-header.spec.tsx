import { render } from '@testing-library/react';

import NotificationHeader from './notification-header';

describe('NotificationHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<NotificationHeader />);
    expect(baseElement).toBeTruthy();
  });
});
