import { render } from '@testing-library/react';

import CreateSchemeHeader from './create-scheme-header';

describe('CreateSchemeHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateSchemeHeader />);
    expect(baseElement).toBeTruthy();
  });
});
