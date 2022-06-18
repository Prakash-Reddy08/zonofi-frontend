import React from 'react';
import { render } from '@testing-library/react-native';
import { Collect } from './collect';

describe('Collect', () => {
  it('should render successfully', () => {
    const { container } = render(<Collect />);
    expect(container).toBeTruthy();
  });
});
