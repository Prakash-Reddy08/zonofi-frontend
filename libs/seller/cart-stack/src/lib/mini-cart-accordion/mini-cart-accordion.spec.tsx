import { render } from '@testing-library/react';

import MiniCartAccordion from './mini-cart-accordion';

describe('MiniCartAccordion', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MiniCartAccordion />);
    expect(baseElement).toBeTruthy();
  });
});
