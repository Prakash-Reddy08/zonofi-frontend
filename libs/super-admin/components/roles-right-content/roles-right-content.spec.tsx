import { render } from '@testing-library/react';

import RolesRightContent from './roles-right-content';

describe('RolesRightContent', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RolesRightContent />);
    expect(baseElement).toBeTruthy();
  });
});
