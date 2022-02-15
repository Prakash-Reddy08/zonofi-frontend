import { render } from '@testing-library/react';

import DistributorInfoCard from './distributor-info-card';

describe('DistributorInfoCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DistributorInfoCard />);
    expect(baseElement).toBeTruthy();
  });
});
