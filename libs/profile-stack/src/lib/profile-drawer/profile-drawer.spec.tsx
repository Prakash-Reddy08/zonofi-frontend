import React from 'react';
import { render } from '@testing-library/react-native';

import ProfileDrawer from './profile-drawer';

describe('ProfileDrawer', () => {
  it('should render successfully', () => {
    const { container } = render(<ProfileDrawer />);
    expect(container).toBeTruthy();
  });
});
