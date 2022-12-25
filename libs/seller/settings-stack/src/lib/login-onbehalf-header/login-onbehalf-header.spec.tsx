import { render } from '@testing-library/react';

import LoginOnbehalfHeader from './login-onbehalf-header';

describe('LoginOnbehalfHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LoginOnbehalfHeader />);
    expect(baseElement).toBeTruthy();
  });
});
