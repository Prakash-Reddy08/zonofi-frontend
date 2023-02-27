import { render } from '@testing-library/react';

import DivisionDetails from './division-details';

describe('DivisionDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DivisionDetails />);
    expect(baseElement).toBeTruthy();
  });
});
