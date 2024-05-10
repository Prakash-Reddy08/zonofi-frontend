import { render } from '@testing-library/react';

import CfaSearchCard from './cfa-search-card';

describe('CfaSearchCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaSearchCard />);
    expect(baseElement).toBeTruthy();
  });
});
