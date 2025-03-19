import { render } from '@testing-library/react';

import TestStack from './test-stack';

describe('TestStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TestStack />);
    expect(baseElement).toBeTruthy();
  });
});
