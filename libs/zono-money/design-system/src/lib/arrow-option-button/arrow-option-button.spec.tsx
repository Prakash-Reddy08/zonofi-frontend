import { render } from '@testing-library/react';

import ArrowOptionButton from './arrow-option-button';

describe('ArrowOptionButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ArrowOptionButton />);
    expect(baseElement).toBeTruthy();
  });
});
