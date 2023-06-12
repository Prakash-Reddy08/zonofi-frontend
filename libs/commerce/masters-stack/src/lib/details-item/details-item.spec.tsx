import { render } from '@testing-library/react';

import DetailsItem from './details-item';

describe('ProductDetailsItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DetailsItem />);
    expect(baseElement).toBeTruthy();
  });
});
