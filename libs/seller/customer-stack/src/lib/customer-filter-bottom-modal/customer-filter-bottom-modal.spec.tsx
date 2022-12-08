import { render } from '@testing-library/react';

import CustomerFilterBottomModal from './customer-filter-bottom-modal';

describe('CustomerFilterBottomModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomerFilterBottomModal />);
    expect(baseElement).toBeTruthy();
  });
});
