import { render } from '@testing-library/react';

import AppliedSmartFilterView from './applied-smart-filter-view';

describe('AppliedSmartFilterView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AppliedSmartFilterView />);
    expect(baseElement).toBeTruthy();
  });
});
