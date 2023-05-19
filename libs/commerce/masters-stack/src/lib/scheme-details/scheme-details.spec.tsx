import { render } from '@testing-library/react';

import SchemeDetails from './scheme-details';

describe('SchemeDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeDetails />);
    expect(baseElement).toBeTruthy();
  });
});
