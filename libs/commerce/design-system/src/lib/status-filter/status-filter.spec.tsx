import { render } from '@testing-library/react';

import StatusFilter from './status-filter';

describe('StatusFilter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StatusFilter />);
    expect(baseElement).toBeTruthy();
  });
});
