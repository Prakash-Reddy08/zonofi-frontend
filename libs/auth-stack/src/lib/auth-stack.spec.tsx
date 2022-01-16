import { render } from '@testing-library/react';

import AuthStack from './auth-stack';

describe('AuthStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AuthStack />);
    expect(baseElement).toBeTruthy();
  });
});
