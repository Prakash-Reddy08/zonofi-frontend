import React from 'react';
import { render } from '@testing-library/react-native';

import ManualInputFormFields from './manual-input-form-fields';

describe('ManualInputFormFields', () => {
  it('should render successfully', () => {
    const { container } = render(<ManualInputFormFields />);
    expect(container).toBeTruthy();
  });
});
