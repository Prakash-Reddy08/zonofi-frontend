import React from 'react';
import { render } from '@testing-library/react-native';

import IconList from './icon-list';

describe('IconList', () => {
  it('should render successfully', () => {
    const { container } = render(<IconList />);
    expect(container).toBeTruthy();
  });
});
