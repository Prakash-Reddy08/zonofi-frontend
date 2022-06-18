import React from 'react';
import { render } from '@testing-library/react-native';
import { CheckIn } from './check-in';

describe('SelectRoute', () => {
  it('should render successfully', () => {
    const { container } = render(<CheckIn />);
    expect(container).toBeTruthy();
  });
});
