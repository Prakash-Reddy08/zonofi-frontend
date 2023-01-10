import { render } from '@testing-library/react';

import CommerceSchemesStack from './commerce-schemes-stack';

describe('CommerceSchemesStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceSchemesStack />);
    expect(baseElement).toBeTruthy();
  });
});
