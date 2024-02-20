import { render } from '@testing-library/react';

import CustomFooter from './custom-footer';

describe('CustomFooter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomFooter />);
    expect(baseElement).toBeTruthy();
  });
});
