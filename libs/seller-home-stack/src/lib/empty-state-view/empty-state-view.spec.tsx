import { render } from '@testing-library/react';

import EmptyStateView from './empty-state-view';

describe('EmptyStateView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<EmptyStateView />);
    expect(baseElement).toBeTruthy();
  });
});
