import { render } from '@testing-library/react';

import SchemesDetailsDrawer from './schemes-details-drawer';

describe('SchemesDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemesDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
