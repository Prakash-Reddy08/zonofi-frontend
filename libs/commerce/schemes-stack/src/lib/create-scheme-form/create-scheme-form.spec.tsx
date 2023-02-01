import { render } from '@testing-library/react';

import CreateSchemeForm from './create-scheme-form';

describe('CreateSchemeForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateSchemeForm />);
    expect(baseElement).toBeTruthy();
  });
});
