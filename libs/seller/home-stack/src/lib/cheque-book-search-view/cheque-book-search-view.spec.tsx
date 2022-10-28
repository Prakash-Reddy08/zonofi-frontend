import { render } from '@testing-library/react';

import ChequeBookSearchView from './cheque-book-search-view';

describe('ChequeBookSearchView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ChequeBookSearchView />);
    expect(baseElement).toBeTruthy();
  });
});
