import { render } from '@testing-library/react';

import CreateReturnSearch from './create-return-search';

describe('CreateReturnSearch', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CreateReturnSearch />);
    expect(baseElement).toBeTruthy();
  });
});
