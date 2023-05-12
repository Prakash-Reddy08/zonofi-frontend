import { render } from '@testing-library/react';

import PatternedBackdrop from './patterned-backdrop';

describe('PatternedBackdrop', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PatternedBackdrop />);
    expect(baseElement).toBeTruthy();
  });
});
