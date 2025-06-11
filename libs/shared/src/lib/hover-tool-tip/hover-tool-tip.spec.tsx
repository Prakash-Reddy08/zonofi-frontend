import { render } from '@testing-library/react';

import HoverToolTip from './hover-tool-tip';

describe('HoverToolTip', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<HoverToolTip />);
    expect(baseElement).toBeTruthy();
  });
});
