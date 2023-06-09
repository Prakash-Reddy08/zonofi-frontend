import { render } from '@testing-library/react';

import TableAccessor from './table-accessor';

describe('TableAccessor', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TableAccessor />);
    expect(baseElement).toBeTruthy();
  });
});
