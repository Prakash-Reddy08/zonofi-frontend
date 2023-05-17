import { render } from '@testing-library/react';

import CfaDetailsDrawer from './cfa-details-drawer';

describe('CfaDetailsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaDetailsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
