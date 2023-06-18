import { render } from '@testing-library/react';

import CustomTableAccessor from './custom-table-accessor';

describe('CustomTableAccessor', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomTableAccessor />);
    expect(baseElement).toBeTruthy();
  });
});
