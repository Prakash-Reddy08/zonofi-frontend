import { render } from '@testing-library/react';

import LoginOnbehalfCard from './login-onbehalf-card';

describe('LoginOnbehalfCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LoginOnbehalfCard />);
    expect(baseElement).toBeTruthy();
  });
});
