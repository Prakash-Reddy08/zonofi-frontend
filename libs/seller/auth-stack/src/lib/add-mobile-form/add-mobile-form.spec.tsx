import { render } from '@testing-library/react';

import AddMobileForm from './add-mobile-form';

describe('AddMobileForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddMobileForm />);
    expect(baseElement).toBeTruthy();
  });
});
