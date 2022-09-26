import React from 'react';
import { render } from '@testing-library/react-native';

import ManualInputFormButton from './manual-input-form-button';

describe('ManualInputFormButton', () => {
  it('should render successfully', () => {
    const { container } = render(<ManualInputFormButton />);
    expect(container).toBeTruthy();
  });
});
