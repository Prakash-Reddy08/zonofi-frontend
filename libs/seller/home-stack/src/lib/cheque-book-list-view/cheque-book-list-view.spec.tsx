import { render } from '@testing-library/react';

import ChequeBookListView from './cheque-book-list-view';

describe('ChequeBookListView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ChequeBookListView />);
    expect(baseElement).toBeTruthy();
  });
});
