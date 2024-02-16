import React from 'react';
import { render } from '@testing-library/react-native';

import ExcelPreview from './excel.preview';

describe('ExcelPreview', () => {
  it('should render successfully', () => {
    const { container } = render(<ExcelPreview />);
    expect(container).toBeTruthy();
  });
});
