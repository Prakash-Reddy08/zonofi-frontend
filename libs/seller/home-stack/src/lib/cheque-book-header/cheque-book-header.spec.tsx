import { render } from '@testing-library/react';

import ChequeBookHeader from './cheque-book-header';

describe('ChequeBookHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ChequeBookHeader />);
    expect(baseElement).toBeTruthy();
  });
});
