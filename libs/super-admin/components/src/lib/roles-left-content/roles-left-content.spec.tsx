import { render } from '@testing-library/react';

import RolesLeftContent from './roles-left-content';

describe('RolesLeftContent', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RolesLeftContent />);
    expect(baseElement).toBeTruthy();
  });
});
