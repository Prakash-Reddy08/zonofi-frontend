import { render } from '@testing-library/react';

import DataHooks from './data-hooks';

describe('DataHooks', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DataHooks />);
    expect(baseElement).toBeTruthy();
  });
});
