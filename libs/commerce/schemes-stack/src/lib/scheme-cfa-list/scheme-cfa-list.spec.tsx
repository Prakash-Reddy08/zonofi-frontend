import { render } from '@testing-library/react';

import SchemeCfaList from './scheme-cfa-list';

describe('SchemeCfaList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemeCfaList />);
    expect(baseElement).toBeTruthy();
  });
});
