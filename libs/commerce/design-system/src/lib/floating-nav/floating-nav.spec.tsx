import { render } from '@testing-library/react';

import FloatingNav from './floating-nav';

describe('FloatingNav', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FloatingNav />);
    expect(baseElement).toBeTruthy();
  });
});
