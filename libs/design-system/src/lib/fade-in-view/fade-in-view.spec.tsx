import React from 'react';
import { render } from '@testing-library/react-native';

import FadeInView from './fade-in-view';

describe('FadeInView', () => {
  it('should render successfully', () => {
    const { container } = render(<FadeInView />);
    expect(container).toBeTruthy();
  });
});
