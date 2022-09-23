import React from 'react';
import { render } from '@testing-library/react-native';
import { LoginForm } from './login-form';

describe('LoginForm', () => {
  it('should render successfully', () => {
    const { container } = render(<LoginForm />);
    expect(container).toBeTruthy();
  });
});
