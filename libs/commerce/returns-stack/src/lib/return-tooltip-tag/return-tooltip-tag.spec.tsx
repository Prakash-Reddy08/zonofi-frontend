import { render } from '@testing-library/react';

import ReturnTooltipTag from './return-tooltip-tag';

describe('ReturnTooltipTag', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnTooltipTag />);
    expect(baseElement).toBeTruthy();
  });
});
