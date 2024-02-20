import { render } from '@testing-library/react';

import AddMemberButton from './add-member-button';

describe('AddMemberButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddMemberButton />);
    expect(baseElement).toBeTruthy();
  });
});
