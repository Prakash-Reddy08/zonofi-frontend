import { render } from '@testing-library/react';

import OrderLogs from './order-logs';

describe('OrderLogs', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OrderLogs />);
    expect(baseElement).toBeTruthy();
  });
});
