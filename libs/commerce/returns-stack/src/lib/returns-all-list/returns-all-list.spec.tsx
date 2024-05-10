import { render } from '@testing-library/react';

import ReturnsAllList from './returns-all-list';

describe('ReturnsAllList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnsAllList />);
    expect(baseElement).toBeTruthy();
  });
});
