import { render } from '@testing-library/react';

import CustomTableHeader from './custom-table-header';

describe('CustomTableHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomTableHeader />);
    expect(baseElement).toBeTruthy();
  });
});
