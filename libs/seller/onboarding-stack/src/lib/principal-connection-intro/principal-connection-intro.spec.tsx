import { render } from '@testing-library/react';

import PrincipalConnectionIntro from './principal-connection-intro';

describe('PrincipalConnectionIntro', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PrincipalConnectionIntro />);
    expect(baseElement).toBeTruthy();
  });
});
