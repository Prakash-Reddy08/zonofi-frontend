import { render } from '@testing-library/react';

import FabGroup from './fab-group';

describe('FabGroup', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FabGroup />);
    expect(baseElement).toBeTruthy();
  });
});
