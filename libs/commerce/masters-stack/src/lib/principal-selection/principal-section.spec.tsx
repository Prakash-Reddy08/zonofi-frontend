import { render } from '@testing-library/react';

import PrincipalSection from './principal-selection';

describe('PrincipalSection', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PrincipalSection />);
    expect(baseElement).toBeTruthy();
  });
});
