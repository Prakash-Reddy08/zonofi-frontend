import { render } from '@testing-library/react';

import ReturnsDetailsList from './returns-details-list';

describe('ReturnsDetailsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnsDetailsList />);
    expect(baseElement).toBeTruthy();
  });
});
