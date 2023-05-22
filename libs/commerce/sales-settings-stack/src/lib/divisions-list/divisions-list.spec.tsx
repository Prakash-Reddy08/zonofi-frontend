import { render } from '@testing-library/react';

import DivisionsList from './divisions-list';

describe('DivisionsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DivisionsList />);
    expect(baseElement).toBeTruthy();
  });
});
