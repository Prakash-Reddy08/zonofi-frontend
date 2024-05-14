import { render } from '@testing-library/react';

import ReturnDraftList from './return-draft-list';

describe('ReturnDraftList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnDraftList />);
    expect(baseElement).toBeTruthy();
  });
});
