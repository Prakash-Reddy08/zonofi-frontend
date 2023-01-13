import { render } from '@testing-library/react';

import SchemesFloatingNav from './schemes-floating-nav';

describe('SchemesFloatingNav', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemesFloatingNav />);
    expect(baseElement).toBeTruthy();
  });
});
