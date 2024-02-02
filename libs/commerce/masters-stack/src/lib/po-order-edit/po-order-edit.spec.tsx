import { render } from '@testing-library/react';

import PoOrderEditList from './po-order-edit';

describe('PoOrderEditList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PoOrderEditList />);
    expect(baseElement).toBeTruthy();
  });
});
