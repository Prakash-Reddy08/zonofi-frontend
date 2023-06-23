import { render } from '@testing-library/react';

import CustomerGroups from './customer-groups';

describe('CustomerGroups', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerGroups />);
    expect(baseElement).toBeTruthy();
  });
});
