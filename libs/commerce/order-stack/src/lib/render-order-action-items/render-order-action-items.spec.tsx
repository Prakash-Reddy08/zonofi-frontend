import { render } from '@testing-library/react';

import RenderOrderActionItems from './render-order-action-items';

describe('RenderOrderActionItems', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RenderOrderActionItems />);
    expect(baseElement).toBeTruthy();
  });
});
