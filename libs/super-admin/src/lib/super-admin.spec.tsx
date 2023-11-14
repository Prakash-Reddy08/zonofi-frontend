import { render } from '@testing-library/react';

import SuperAdmin from './super-admin';

describe('SuperAdmin', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SuperAdmin />);
    expect(baseElement).toBeTruthy();
  });
});
