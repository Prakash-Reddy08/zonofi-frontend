import { render } from '@testing-library/react';

import PrincipalCard from './principal-card';

describe('PrincipalCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PrincipalCard />);
    expect(baseElement).toBeTruthy();
  });
});
