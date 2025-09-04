import { render } from '@testing-library/react';

import GrowStack from './grow-stack';

describe('GrowStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GrowStack />);
    expect(baseElement).toBeTruthy();
  });
});
