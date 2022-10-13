import { render } from '@testing-library/react';

import CustomerInfoCard from './customer-info-card';

describe('CustomerInfoCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerInfoCard />);
    expect(baseElement).toBeTruthy();
  });
});
