import { render } from '@testing-library/react';

import { MultiToast } from './multi-toast';

describe('Toast', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MultiToast />);
    expect(baseElement).toBeTruthy();
  });
});
