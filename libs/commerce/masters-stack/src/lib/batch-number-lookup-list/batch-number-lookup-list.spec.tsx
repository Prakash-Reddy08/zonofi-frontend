import { render } from '@testing-library/react';

import BatchNumberLookupList from './batch-number-lookup-list';

describe('BatchNumberLookupList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BatchNumberLookupList />);
    expect(baseElement).toBeTruthy();
  });
});
