import { render } from '@testing-library/react';

import GlobalFilter from './global-filter';

describe('GlobalFilter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GlobalFilter />);
    expect(baseElement).toBeTruthy();
  });
});
