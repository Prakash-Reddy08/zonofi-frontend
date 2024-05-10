import { render } from '@testing-library/react';

import CfaDetails from './cfa-details';

describe('CfaDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaDetails />);
    expect(baseElement).toBeTruthy();
  });
});
