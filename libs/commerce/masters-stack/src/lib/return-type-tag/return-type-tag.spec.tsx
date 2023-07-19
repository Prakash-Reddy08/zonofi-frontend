import { render } from '@testing-library/react';

import ReturnTypeTag from './return-type-tag';

describe('ReturnTypeTag', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnTypeTag />);
    expect(baseElement).toBeTruthy();
  });
});
