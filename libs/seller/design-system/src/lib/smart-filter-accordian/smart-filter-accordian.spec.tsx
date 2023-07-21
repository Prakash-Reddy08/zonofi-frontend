import { render } from '@testing-library/react';

import SmartFilterAccordian from './smart-filter-accordian';

describe('SmartFilterAccordian', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SmartFilterAccordian />);
    expect(baseElement).toBeTruthy();
  });
});
