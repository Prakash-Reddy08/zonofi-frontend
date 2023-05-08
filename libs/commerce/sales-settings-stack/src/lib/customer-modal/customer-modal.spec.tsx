import { render } from '@testing-library/react';

import CustomerModal from './customer-modal';

describe('CustomerModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerModal />);
    expect(baseElement).toBeTruthy();
  });
});
