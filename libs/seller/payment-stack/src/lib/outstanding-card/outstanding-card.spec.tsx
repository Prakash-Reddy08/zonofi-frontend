import { render } from '@testing-library/react';

import OutstandingCard from './outstanding-card';

describe('OutstandingCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OutstandingCard />);
    expect(baseElement).toBeTruthy();
  });
});
