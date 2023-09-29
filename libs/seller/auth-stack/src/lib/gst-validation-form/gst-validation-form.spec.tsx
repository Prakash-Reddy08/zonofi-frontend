import { render } from '@testing-library/react';

import GstValidationForm from './gst-validation-form';

describe('GstValidationForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GstValidationForm />);
    expect(baseElement).toBeTruthy();
  });
});
