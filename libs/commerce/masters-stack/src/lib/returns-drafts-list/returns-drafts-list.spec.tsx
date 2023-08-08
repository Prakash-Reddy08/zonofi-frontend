import { render } from '@testing-library/react';

import ReturnsDraftsList from './returns-drafts-list';

describe('ReturnsDraftsList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnsDraftsList />);
    expect(baseElement).toBeTruthy();
  });
});
