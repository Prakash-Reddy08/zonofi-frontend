import { render } from '@testing-library/react';

import SchemesDrawerHeader from './schemes-drawer-header';

describe('SchemesDrawerHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemesDrawerHeader />);
    expect(baseElement).toBeTruthy();
  });
});
