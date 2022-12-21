import { render } from '@testing-library/react';

import FirmCreationForm from './firm-creation-form';

describe('FirmCreationForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FirmCreationForm />);
    expect(baseElement).toBeTruthy();
  });
});
