import { render } from '@testing-library/react';

import SchemeDetailsDrawer from './scheme-details-drawer';

describe('SchemeDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
