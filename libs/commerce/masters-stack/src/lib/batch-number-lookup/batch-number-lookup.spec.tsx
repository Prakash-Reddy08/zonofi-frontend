import { render } from '@testing-library/react';

import BatchNumberLookup from './batch-number-lookup';

describe('BatchNumberLookup', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BatchNumberLookup />);
    expect(baseElement).toBeTruthy();
  });
});
