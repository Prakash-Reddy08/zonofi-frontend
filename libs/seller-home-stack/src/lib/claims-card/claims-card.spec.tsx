import { render } from '@testing-library/react';

import ClaimsCard from './claims-card';

describe('ClaimsCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ClaimsCard />);
    expect(baseElement).toBeTruthy();
  });
});
