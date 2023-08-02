import { render } from '@testing-library/react';

import DetailsHeader from './order-details-header';

describe('DetailsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DetailsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
