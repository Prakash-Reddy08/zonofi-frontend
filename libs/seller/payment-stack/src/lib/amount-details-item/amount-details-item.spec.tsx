import { render } from '@testing-library/react';

import AmountDetailsItem from './amount-details-item';

describe('AmountDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AmountDetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
