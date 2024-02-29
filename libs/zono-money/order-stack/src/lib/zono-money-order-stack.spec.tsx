import { render } from '@testing-library/react';

import ZonoMoneyOrderStack from './zono-money-order-stack';

describe('ZonoMoneyOrderStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ZonoMoneyOrderStack />);
    expect(baseElement).toBeTruthy();
  });
});
