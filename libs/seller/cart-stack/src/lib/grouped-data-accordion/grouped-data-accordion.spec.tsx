import { render } from '@testing-library/react';

import GroupedDataAccordion from './grouped-data-accordion';

describe('GroupedDataAccordion', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GroupedDataAccordion />);
    expect(baseElement).toBeTruthy();
  });
});
