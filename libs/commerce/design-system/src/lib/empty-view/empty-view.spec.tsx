import { render } from '@testing-library/react';

import EmptyView from './empty-view';

describe('EmptyView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<EmptyView />);
    expect(baseElement).toBeTruthy();
  });
});
