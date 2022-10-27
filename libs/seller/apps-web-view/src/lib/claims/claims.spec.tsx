import React from 'react';
import { render } from '@testing-library/react-native';
import Claims from './claims';
describe('claims', () => {
  it('should render successfully', () => {
    const { container } = render(<Claims />);
    expect(container).toBeTruthy();
  });
});
