import { render } from '@testing-library/react';

import CustomHeader from './custom-header';

describe('CustomHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomHeader />);
    expect(baseElement).toBeTruthy();
  });
});
