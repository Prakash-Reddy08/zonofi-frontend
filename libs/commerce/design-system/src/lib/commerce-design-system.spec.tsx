import { render } from '@testing-library/react';

import CommerceDesignSystem from './commerce-design-system';

describe('CommerceDesignSystem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceDesignSystem />);
    expect(baseElement).toBeTruthy();
  });
});
