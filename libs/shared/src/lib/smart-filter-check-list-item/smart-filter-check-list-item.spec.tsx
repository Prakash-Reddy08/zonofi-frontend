import { render } from '@testing-library/react';

import SmartFilterCheckListItem from './smart-filter-check-list-item';

describe('SmartFilterCheckListItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SmartFilterCheckListItem />);
    expect(baseElement).toBeTruthy();
  });
});
