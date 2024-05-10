import { render } from '@testing-library/react';

import SchemeDetailsItem from './scheme-details-item';

describe('SchemeDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeDetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
