import { render } from '@testing-library/react';

import DivisionDetailsDrawer from './division-details-drawer';

describe('DivisionDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DivisionDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
