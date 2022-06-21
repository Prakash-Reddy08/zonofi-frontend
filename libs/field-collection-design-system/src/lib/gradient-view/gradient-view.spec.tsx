import React from 'react';
import { render } from '@testing-library/react-native';

import GradientView from './gradient-view';

describe('GradientView', () => {
  it('should render successfully', () => {
    const { container } = render(<GradientView />);
    expect(container).toBeTruthy();
  });
});
