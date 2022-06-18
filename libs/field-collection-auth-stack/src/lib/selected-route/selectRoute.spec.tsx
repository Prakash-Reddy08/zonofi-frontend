import React from 'react';
import { render } from '@testing-library/react-native';
import { SelectRoute } from './selectRoute';

describe('SelectRoute', () => {
  it('should render successfully', () => {
    const { container } = render(<SelectRoute />);
    expect(container).toBeTruthy();
  });
});
