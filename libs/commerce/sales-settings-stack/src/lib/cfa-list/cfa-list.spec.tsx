import { render } from '@testing-library/react';

import CfaList from './cfa-list';

describe('CfaList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaList />);
    expect(baseElement).toBeTruthy();
  });
});
