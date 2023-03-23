import { render } from '@testing-library/react';

import AccordianList from './accordian-list';

describe('AccordianList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AccordianList />);
    expect(baseElement).toBeTruthy();
  });
});
