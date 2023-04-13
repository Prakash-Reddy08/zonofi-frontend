import { render } from '@testing-library/react';

import PopSelector from './pop-selector';

describe('PopSelector', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PopSelector />);
    expect(baseElement).toBeTruthy();
  });
});