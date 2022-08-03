import { render } from '@testing-library/react';

import LogoutCard from './logout-card';

describe('LogoutCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LogoutCard />);
    expect(baseElement).toBeTruthy();
  });
});
