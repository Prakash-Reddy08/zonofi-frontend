import { render } from '@testing-library/react';

import CommerceOrderStack from './commerce-order-stack';

describe('CommerceOrderStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceOrderStack />);
    expect(baseElement).toBeTruthy();
  });
});
