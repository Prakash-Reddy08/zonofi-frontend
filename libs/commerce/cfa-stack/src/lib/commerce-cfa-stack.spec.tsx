import { render } from '@testing-library/react';

import CommerceCfaStack from './commerce-cfa-stack';

describe('CommerceCfaStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceCfaStack />);
    expect(baseElement).toBeTruthy();
  });
});
