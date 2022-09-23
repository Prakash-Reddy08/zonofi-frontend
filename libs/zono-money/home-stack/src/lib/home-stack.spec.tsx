import { render } from '@testing-library/react';

import HomeStack from './home-stack';

describe('HomeStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<HomeStack />);
    expect(baseElement).toBeTruthy();
  });
});
