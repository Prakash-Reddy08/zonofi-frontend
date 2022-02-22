import React from 'react';
import { render } from '@testing-library/react-native';

import ZButton from './zbutton';

describe('ZButton', () => {
  it('should render successfully', () => {
    const { container } = render(<ZButton />);
    expect(container).toBeTruthy();
  });
});
