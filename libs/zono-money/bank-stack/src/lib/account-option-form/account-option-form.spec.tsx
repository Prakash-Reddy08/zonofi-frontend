import { render } from '@testing-library/react';

import AccountOptionForm from './account-option-form';

describe('AccountOptionForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AccountOptionForm />);
    expect(baseElement).toBeTruthy();
  });
});
