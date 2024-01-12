import { render } from '@testing-library/react';

import AddSchemeFormDrawer from './add-scheme-form-drawer';

describe('AddSchemeFormDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddSchemeFormDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
