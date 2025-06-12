import { render } from '@testing-library/react';

import OrderStatusTags from './order-status-tags';

describe('OrderStatusTags', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <OrderStatusTags orderStatus={''} inList={false} />
    );
    expect(baseElement).toBeTruthy();
  });
});
