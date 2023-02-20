import { render } from '@testing-library/react';

import SearchModal from './search-modal';

describe('SearchModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SearchModal />);
    expect(baseElement).toBeTruthy();
  });
});
